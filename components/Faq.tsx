export const Faq = () => {
  return (
    <>
      <div>
        <section className="max-w-4xl text-black mx-auto py-16 px-4">
          <h2 className="text-3xl font-semibold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <h3 className="text-center pb-5">Got questions? We’ve answered the most common ones about our <br /> Webmind Studio UI/UX design services, subscription options, process, and delivery.</h3>

          <div className="space-y-4">
            <details className="group rounded-xl bg-white shadow-md p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                What services do you offer?
                <span className="transition group-open:rotate-45 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                We provide UI/UX design services including web, mobile, and
                dashboard design.
              </p>
            </details>

            <details className="group rounded-xl bg-white shadow-md p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                How long does a project take?
                <span className="transition group-open:rotate-45 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Most projects take between 2–6 weeks depending on complexity.
              </p>
            </details>
            <details className="group rounded-xl bg-white shadow-md p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                How fast will I receive my designs?
                <span className="transition group-open:rotate-45 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Most design requests are delivered within 2–3 business days, depending on the complexity of the task.
              </p>
            </details>
            <details className="group rounded-xl bg-white shadow-md p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                Which tools do you use for design?
                <span className="transition group-open:rotate-45 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                We mainly use Figma for all UI/UX designs. Files are shared so you can easily collaborate with your team.
              </p>
            </details>
            <details className="group rounded-xl bg-white shadow-md p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                Can I cancel or pause my subscription anytime?
                <span className="transition group-open:rotate-45 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Yes. You can cancel or pause your subscription anytime—no long-term contracts or hidden fees.
              </p>
            </details>
          </div>
        </section>
      </div>
    </>
  );
};
