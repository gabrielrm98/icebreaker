// supabase/functions/webhook-mp/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

serve(async (req) => {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get('data.id') || url.searchParams.get('id');
        const type = url.searchParams.get('type');

        if (type !== 'payment') {
            return new Response('Not a payment event', { status: 200 });
        }

        if (!id) {
            throw new Error('No payment ID in query params');
        }

        const mpAccessToken = Deno.env.get('MERCADO_PAGO_ACCESS_TOKEN');
        if (!mpAccessToken) {
            throw new Error('Chave do MP não configurada');
        }

        // Busca detalhes desse pagamento lá no Mercado Pago para confirmar que é verdade (evita hacker)
        const paymentResponse = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
            headers: { 'Authorization': `Bearer ${mpAccessToken}` }
        });

        const payment = await paymentResponse.json();

        if (!paymentResponse.ok) {
            throw new Error(`MP Error ${paymentResponse.status}`);
        }

        // Se o pagamento for aprovado, nós liberamos o crédito
        if (payment.status === 'approved') {
            const preferenceId = payment.order.id; // Ou a external_reference, dependendo do payload do MP
            const externalReference = payment.external_reference; // É o ID do UUID do Supabase do usuário!

            const supabaseClient = createClient(
                Deno.env.get('SUPABASE_URL') ?? '',
                Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '' // Chave mestre de ADMIN para pular o RLS e injetar o crédito
            );

            if (!externalReference) {
                throw new Error('No external_reference (user_id) found on payment');
            }

            // Descobre quando de crédito esse pacote deu através da Tabela Payments
            const { data: payRecord, error: searchError } = await supabaseClient
                .from('payments')
                .select('*')
                .eq('user_id', externalReference)
                .order('created_at', { ascending: false })
                .limit(1)
                .single();

            if (payRecord && payRecord.status === 'pending') {
                // Efetiva o crédito!
                const creditsBought = payRecord.credits_amount;

                // Incrementa
                const { error: rpcError } = await supabaseClient.rpc('increment_credits', {
                    user_id_param: externalReference,
                    amount_param: creditsBought
                });

                if (!rpcError) {
                    // Marca como aprovado na tabela payments local
                    await supabaseClient.from('payments').update({ status: 'approved' }).eq('id', payRecord.id);
                }
            }
        }

        return new Response('OK', { status: 200 });

    } catch (error: any) {
        console.error('Webhook Error:', error.message);
        return new Response('Webhook errored', { status: 400 });
    }
});
