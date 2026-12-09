"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { ServiceType } from "../app/lib";
import { paul, theme } from "../app/lib";
import SlingButton from "./SlingButton";

interface BookingFormProps {
  serviceType: ServiceType;
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
}

type Status = "idle" | "submitting" | "success" | "error" | "not-configured";

const fieldClass =
  "mt-2 w-full scheme-dark rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-base text-neutral-100 placeholder:text-neutral-600 transition-colors focus:border-purple-500 focus-visible:outline-2 focus-visible:outline-purple-400";

const labelClass = "text-sm font-semibold uppercase tracking-widest text-neutral-300";

const fileClass = `${fieldClass} text-sm file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-purple-600 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-white hover:file:bg-purple-500`;

const Field = ({ id, label, required, wide, children }: FieldProps) => (
  <div className={wide ? "sm:col-span-2" : undefined}>
    <label htmlFor={id} className={labelClass}>
      {label}
      {required && (
        <span aria-hidden="true" className="ml-1 text-purple-400">*</span>
      )}
    </label>
    {children}
  </div>
);

const YesNo = ({ name, legend }: { name: string; legend: string }) => (
  <fieldset>
    <legend className={labelClass}>
      {legend}
      <span aria-hidden="true" className="ml-1 text-purple-400">*</span>
    </legend>
    <div className="mt-1 flex gap-6">
      {["Yes", "No"].map((option) => (
        <label key={option} className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            name={name}
            value={option}
            required
            className="accent-purple-500"
          />
          {option}
        </label>
      ))}
    </div>
  </fieldset>
);

const BookingForm = ({ serviceType }: BookingFormProps) => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    // Generate timestamp for unique subject line
    const stamp = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
    
    // Set the hidden _subject field synchronously, since state won't update before form submission
    const nameInput = event.currentTarget.elements.namedItem("name");
    const name = nameInput instanceof HTMLInputElement ? nameInput.value : "";
    const subject = `Booking Request from ${name.trim() || "Website Visitor"} (${stamp})`;
    const subjectField = event.currentTarget.elements.namedItem("_subject");
    if (subjectField instanceof HTMLInputElement) {
      subjectField.value = subject;
    }
    
    const formEndpoint = paul.bookingFormUrl;
    if (!formEndpoint) {
      setStatus("not-configured");
      return;
    }
    const formData = new FormData(event.currentTarget);
    setStatus("submitting");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="w-full max-w-4xl rounded-lg border border-purple-900/60 bg-linear-to-b from-neutral-900 to-purple-950/60 p-8 text-center"
      >
        <h2 className={`font-display text-4xl ${theme.heading}`}>Summon received</h2>
        <p className={`mt-2 ${theme.muted}`}>
          The signal has reached the tower. This is <strong className="text-neutral-100">not yet an official appointment</strong>.
          A member of the crew will contact you to finalize the quest.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className={`grid w-full min-w-0 max-w-4xl gap-6 rounded-lg border-t-2 border-t-purple-500 p-6 sm:grid-cols-2 sm:p-10 ${theme.panel}`}
    >
      <div
        role="note"
        className="rounded-md border-2 border-amber-500/70 bg-amber-950/30 p-4 sm:col-span-2"
      >
        <p className="text-sm font-bold uppercase tracking-widest text-amber-400">
          Quest warning
        </p>
        <p className="mt-1 text-sm text-neutral-100">
          This form is <strong>NOT</strong> an official appointment. It is only a
          summon for a consultation. A member of the crew will reach out to
          confirm whether the quest can begin.
        </p>
      </div>

      <h2 className={`font-display text-4xl sm:col-span-2 ${theme.heading}`}>
        {serviceType === "tattoo" ? "Tattoo Quest" : "Piercing Quest"}
      </h2>
      <input type="hidden" name="_subject" defaultValue="" />
      <input type="hidden" name="serviceType" value={serviceType} />
      <input type="hidden" name="artist" value={paul.name} />

      <Field id="name" label="Name" required>
        <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} />
      </Field>
      <Field id="email" label="Email" required>
        <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </Field>
      <Field id="phone" label="Phone number" required>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={fieldClass} />
      </Field>

      <Field id="date" label="Preferred date (optional)">
        <input id="date" name="preferredDate" type="date" className={fieldClass} />
      </Field>
      <Field id="time" label="Preferred time (optional)">
        <input id="time" name="preferredTime" type="time" className={fieldClass} />
      </Field>

      {serviceType === "tattoo" ? (
        <>
          <Field id="placement" label="Where do you want your tattoo?" required>
            <input id="placement" name="placement" type="text" required placeholder="e.g. left forearm" className={fieldClass} />
          </Field>
          <Field id="size" label="What is the size of your tattoo?" required>
            <input id="size" name="size" type="text" required placeholder='e.g. 4" x 6"' className={fieldClass} />
          </Field>
          <Field id="color" label="What color?" required>
            <select id="color" name="color" required defaultValue="" className={fieldClass}>
              <option value="" disabled>Select one</option>
              <option value="Black and grey">Black and grey</option>
              <option value="Color">Color</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </Field>
          <YesNo name="coverUp" legend="Is this a cover up?" />
          <Field id="reference" label="Reference image (optional)" wide>
            <input id="reference" name="referenceImage" type="file" accept="image/*" className={fileClass} />
          </Field>
          <Field id="details" label="Additional info (optional)" wide>
            <textarea id="details" name="additionalInfo" rows={5} className={fieldClass} />
          </Field>
        </>
      ) : (
        <>
          <YesNo name="forMinor" legend="Is this piercing for a minor?" />
          <Field id="piercing" label="What piercing are you looking to get?" required>
            <input id="piercing" name="piercing" type="text" required placeholder="e.g. helix, septum, navel" className={fieldClass} />
          </Field>
          <p className={`text-sm sm:col-span-2 ${theme.accentText}`}>
            * Minors must be accompanied by a parent or legal guardian with valid ID.
          </p>
        </>
      )}

      <div aria-live="polite" className="sm:col-span-2">
        {(status === "error" || status === "not-configured") && (
          <p role="alert" className="text-sm text-red-400">
            {status === "not-configured"
              ? "The booking form isn't connected for this selection yet. Please contact the shop directly."
              : "Something went wrong sending your request. Please try again."}
          </p>
        )}
      </div>

      <SlingButton
        type="submit"
        disabled={status === "submitting"}
        className={`py-3! text-base! sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {status === "submitting" ? "Sending the summon..." : "Send"}
      </SlingButton>
    </form>
  );
};

export default BookingForm;
