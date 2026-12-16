import { Button } from "@/components/ui/button";
import { ListService } from "@/constant/service-contact";

export const Contact = () => {
  return (
    <section className="py-10 lg:py-20">
      <div className="custom-container">
        <div className="text-center">
          <h2 className="font-bold text-display-sm lg:text-display-xl">
            Ready to Start? Let’s Talk.
          </h2>
          <p className="text-neutral-400 font-medium text-text-sm lg:text-text-lg mt-4">
            Tell us what you need, and we’ll get back to you soon.
          </p>
        </div>
        <div className="m-auto mt-6 lg:mt-12 w-full max-w-180">
          <form action="" className="flex flex-col gap-y-5">
            <div>
              <label htmlFor="" className="block">
                Name
              </label>
              <input
                type="text"
                required
                id="name"
                placeholder="Enter your name"
                className="mt-1.5 border border-neutral-800 p-4 w-full rounded-xl outline-none focus:none"
              />
            </div>
            <div className="block">
              <label htmlFor="" className="block">
                Email
              </label>
              <input
                type="email"
                required
                id="email"
                placeholder="Enter your email"
                className="mt-1.5 border border-neutral-800 p-4 w-full rounded-xl outline-none focus:none"
              />
            </div>
            <div>
              <label htmlFor="" className="block">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                placeholder="Enter your message"
                required
                rows={5}
                className="mt-1.5 border border-neutral-800 p-4 w-full rounded-xl outline-none focus:none"
              ></textarea>
            </div>

            <div className="mt-5 mb-10">
              <h3 className="text-text-sm font-bold">Service</h3>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 mt-3">
                {ListService.map((list) => (
                  <label
                    key={list.id}
                    htmlFor={`service-${list.id}`}
                    className="flex cursor-pointer items-center gap-3 text-white"
                  >
                    <input
                      id={`service-${list.id}`}
                      type="checkbox"
                      name="services"
                      value={list.items}
                      className="peer sr-only"
                    />

                    {/* Kotak checkbox custom */}
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/20 bg-transparent transition-colors
                     peer-checked:border-orange-500 peer-checked:bg-orange-500
                     peer-focus-visible:ring-2 peer-focus-visible:ring-orange-500/50
                     [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-white transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>

                    <span className="text-text-sm md:text-text-md font-medium">
                      {list.items}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <Button>Send</Button>
          </form>
        </div>
      </div>
    </section>
  );
};
