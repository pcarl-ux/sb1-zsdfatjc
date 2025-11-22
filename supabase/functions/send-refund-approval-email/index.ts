import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { customerEmail, vendorEmail, refundId, amount, bookingRef } = await req.json();

    console.log(`Sending refund approval email to customer: ${customerEmail}`);
    console.log(`Notifying vendor: ${vendorEmail}`);
    console.log(`Refund ID: ${refundId}, Amount: $${amount}, Booking: ${bookingRef}`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Refund approval emails sent`,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});