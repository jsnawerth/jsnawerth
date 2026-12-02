import { SiteNav } from "@/components/SiteNav";

export const metadata = {
  title: "Success",
};

export default function SuccessPage() {
  return (
    <>
      <SiteNav />
      <div className="container response-container">
        <section id="response">
          <h2>Thank you!</h2>
          <p>Your request has been submitted, I will take a look at it and I will answer as soon as possible.</p>
        </section>
      </div>
    </>
  );
}
