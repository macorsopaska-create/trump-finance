const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const response = await fetch(
      'https://api.dexscreener.com/latest/dex/pairs/solana/9d9mb8kooFfaD3SctgZtkxQypkshx6ezhbKio89ixyy2'
    );
    const data = await response.json();
    
    const price = data.pair?.priceUsd ? parseFloat(data.pair.priceUsd) : 0;

    return new Response(JSON.stringify({ price }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error('Failed to fetch TRUMP price:', error);
    return new Response(JSON.stringify({ price: 0, error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});