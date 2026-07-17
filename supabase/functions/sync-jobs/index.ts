import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (_req) => {
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    console.log("Fetching Jobicy...");
    const res = await fetch("https://jobicy.com/api/v2/remote-jobs?count=50");
    const data = await res.json();
    console.log("Jobicy returned", data.jobs?.length, "jobs");

    if (!data.jobs?.length) {
      return new Response(JSON.stringify({ message: "No Jobicy jobs" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const jobs = data.jobs.map((j: any) => ({
      title: j.jobTitle,
      company: j.companyName,
      location: j.jobGeo,
      url: j.url,
      description: j.jobDescription,
      salary: j.salaryMin ? `${j.salaryMin} - ${j.salaryMax} ${j.salaryCurrency}` : null,
      source: "jobicy",
      status: "live",
    }));

    console.log("Upserting", jobs.length, "jobs...");
    const { error } = await supabase
      .from("jobs")
      .upsert(jobs, { onConflict: "url" });

    if (error) {
      console.error("Upsert error:", error.message);
      return new Response(JSON.stringify({ error: error.message }), { status: 400 });
    }

    console.log("Sync succeeded");
    return new Response(
      JSON.stringify({ message: `Jobicy synced ${jobs.length} jobs` }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (err: any) {
    console.error("Fatal:", err.message);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
