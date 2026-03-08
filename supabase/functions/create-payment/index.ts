// supabase/functions/create-payment/index.ts
// Siga as instruções do Deno para o Supabase Edge Functions

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
    // Trata preflight request do navegador (CORS)
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
        );

        // Identifica usuário chamador pela sessão enviada no Authorization
        const { data: { user }, error: authError } = await supabaseClient.auth.getUser();

        if (authError || !user) {
            throw new Error('Usuário não autenticado.');
        }

        const { packId, price, credits } = await req.json();

        if (!packId || !price || !credits) {
            throw new Error('Dados do pacote inválidos.');
        }

        // Criar uma intenção de pagamento no Mercado Pago
        const mpAccessToken = Deno.env.get('MERCADO_PAGO_ACCESS_TOKEN');
        if (!mpAccessToken) {
            throw new Error('Chave do Mercado Pago não configurada no Supabase.');
        }

        // Cria a preferência no MP
        const preferenceResponse = await fetch('https://api.mercadopago.com/checkout/preferences', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${mpAccessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                items: [
                    {
                        id: packId,
                        title: `IceBreaker AI - ${credits} Créditos`,
                        quantity: 1,
                        unit_price: parseFloat(price.toString())
                    }
                ],
                payer: {
                    email: user.email
                },
                external_reference: user.id, // Envia o ID do usuário para sabermos de quem é depois que pagar
                back_urls: {
                    success: "http://localhost:5173/loja?status=success",
                    failure: "http://localhost:5173/loja?status=failure",
                    pending: "http://localhost:5173/loja?status=pending"
                },
                auto_return: "approved"
            })
        });

        const preference = await preferenceResponse.json();

        if (!preferenceResponse.ok) {
            console.error("Erro MP:", preference);
            throw new Error('Falha ao criar preferência de pagamento.');
        }

        // Grava no nosso BD o status "pending" dessa geração da preferência (Opcional, mas seguro)
        const { error: dbError } = await supabaseClient
            .from('payments')
            .insert({
                user_id: user.id,
                mercado_pago_id: preference.id,
                credits_amount: credits,
                price: price,
                status: 'pending'
            });

        if (dbError) {
            console.error("Erro BD:", dbError);
        } // Não barra o usuário se o BD falhar apenas no tracking.

        return new Response(
            JSON.stringify({ checkoutUrl: preference.init_point, preferenceId: preference.id }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 },
        );

    } catch (error: any) {
        return new Response(
            JSON.stringify({ error: error.message }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 },
        );
    }
});
