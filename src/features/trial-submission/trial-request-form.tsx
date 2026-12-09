'use client';

import {useState, type FormEvent, type ReactNode} from 'react';
import {ArrowRight, BriefcaseBusiness, Building2, LockKeyhole, Mail, MapPin, Phone, Users, UserRound} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Textarea} from '@/components/ui/textarea';
import {trialServices, type TrialFormContent} from '@/data/trial-submission';
import {TrialSuccessMessage} from './trial-success-message';

type FieldKey = keyof TrialFormContent['fields'];

/** Input attributes per field; labels and placeholders come from `data/trial-submission.ts`. */
const contactFields: ReadonlyArray<{key: FieldKey; icon: ReactNode; type?: string; autoComplete?: string}> = [
  {key: 'name', icon: <UserRound aria-hidden="true" />, autoComplete: 'name'},
  {key: 'email', icon: <Mail aria-hidden="true" />, type: 'email', autoComplete: 'email'},
  {key: 'phone', icon: <Phone aria-hidden="true" />, type: 'tel', autoComplete: 'tel'},
  {key: 'company', icon: <Building2 aria-hidden="true" />, autoComplete: 'organization'},
  {key: 'industry', icon: <BriefcaseBusiness aria-hidden="true" />},
  {key: 'city', icon: <MapPin aria-hidden="true" />, autoComplete: 'address-level2'},
];

const inputClass = 'h-auto min-w-0 border-0 bg-transparent p-0 text-base shadow-none placeholder:text-content-faint focus-visible:ring-0';
const selectTriggerClass = 'mt-2 h-[54px] w-full rounded-xl border-line-strong bg-white px-4 text-base text-content-muted shadow-none focus:ring-2 focus:ring-primary/10';
const selectContentClass = 'rounded-xl border-line-strong bg-white p-1.5 shadow-xl';
const selectItemClass = 'h-11 rounded-lg pl-9 text-base text-[#4d4b50] focus:bg-palette-red-light focus:text-primary';

function Field({label, required, icon, children}: {label: string; required?: boolean; icon: ReactNode; children: ReactNode}) {
  return (
    <label className="block min-w-0 text-sm font-medium text-content-strong sm:text-base">
      <span>
        {label}
        {required ? <span className="ml-1 text-primary" aria-hidden="true">*</span> : null}
      </span>
      <span className="mt-2 flex min-h-[54px] items-center gap-3 rounded-xl border border-line-strong bg-white px-4 text-[#929196] transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 [&_svg]:size-5 [&_svg]:shrink-0">
        {icon}
        {children}
      </span>
    </label>
  );
}

function StepHeading({id, step, children}: {id: string; step: number; children: ReactNode}) {
  return (
    <h3 id={id} className="flex items-center gap-3 text-base font-semibold text-content-strong sm:text-lg">
      <span className="grid size-8 place-items-center rounded-lg bg-palette-red-light text-sm font-bold text-primary">{step}</span>
      {children}
    </h3>
  );
}

export function TrialRequestForm({content}: {content: TrialFormContent}) {
  const [submitted, setSubmitted] = useState(false);
  const [antiSpamChecked, setAntiSpamChecked] = useState(false);
  const [antiSpamError, setAntiSpamError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!antiSpamChecked) {
      setAntiSpamError(true);
      form.querySelector<HTMLInputElement>('[name="antiSpam"]')?.focus();
      return;
    }
    setSubmitted(true);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="rounded-[28px] border border-black/6 bg-white p-5 shadow-[0_24px_70px_rgba(22,16,20,.16)] sm:rounded-[34px] sm:p-8 lg:p-12" noValidate>
        <header>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#1b191d] sm:text-3xl">{content.title}</h2>
          <p className="mt-2 text-lg text-[#929196]">{content.requiredNote}</p>
        </header>

        <section className="mt-7 sm:mt-9" aria-labelledby="about-you-heading">
          <StepHeading id="about-you-heading" step={1}>{content.aboutYou}</StepHeading>
          <div className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
            {contactFields.map(({key, icon, type, autoComplete}) => (
              <Field key={key} label={content.fields[key].label} required icon={icon}>
                <Input name={key} type={type} autoComplete={autoComplete} required placeholder={content.fields[key].placeholder} className={inputClass} />
              </Field>
            ))}
          </div>
        </section>

        <section className="mt-7 border-t border-palette-grey-light pt-6 sm:mt-9 sm:pt-8" aria-labelledby="needs-heading">
          <StepHeading id="needs-heading" step={2}>{content.needs}</StepHeading>
          <div className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
            <div className="block min-w-0 text-sm font-medium text-content-strong sm:text-base">
              <span id="service-label">
                {content.service.label}
                <span className="ml-1 text-primary" aria-hidden="true">*</span>
              </span>
              <Select name="service" required>
                <SelectTrigger aria-labelledby="service-label" className={selectTriggerClass}>
                  <span className="flex flex-1 items-center gap-3">
                    <BriefcaseBusiness className="size-5 text-[#929196]" aria-hidden="true" />
                    <SelectValue placeholder={content.service.placeholder} />
                  </span>
                </SelectTrigger>
                <SelectContent className={selectContentClass}>
                  {trialServices.map(({value, label}) => <SelectItem key={value} value={value} className={selectItemClass}>{label}</SelectItem>)}
                  <SelectItem value="other" className={selectItemClass}>{content.service.other}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="block min-w-0 text-sm font-medium text-content-strong sm:text-base">
              <span id="agency-label">{content.agency.label}</span>
              <Select name="agency">
                <SelectTrigger aria-labelledby="agency-label" className={selectTriggerClass}>
                  <span className="flex flex-1 items-center gap-3">
                    <Users className="size-5 text-[#929196]" aria-hidden="true" />
                    <SelectValue placeholder={content.agency.placeholder} />
                  </span>
                </SelectTrigger>
                <SelectContent className={selectContentClass}>
                  <SelectItem value="yes" className={selectItemClass}>{content.agency.yes}</SelectItem>
                  <SelectItem value="no" className={selectItemClass}>{content.agency.no}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <label className="mt-4 block text-sm font-medium text-content-strong sm:mt-5 sm:text-base">
            {content.note.label}
            <Textarea name="note" placeholder={content.note.placeholder} className="mt-2 min-h-32 resize-y rounded-xl border-line-strong px-4 py-3 text-base shadow-none placeholder:text-content-faint focus-visible:ring-primary/20 sm:min-h-40" />
          </label>
        </section>

        <div className="mt-6 flex flex-col gap-5 sm:mt-7">
          <label className="flex w-fit cursor-pointer items-center gap-3 rounded-md border border-[#d8d8da] bg-surface-muted px-4 py-3.5 text-sm text-content-strong shadow-sm">
            <input
              name="antiSpam"
              type="checkbox"
              checked={antiSpamChecked}
              onChange={(event) => {
                setAntiSpamChecked(event.target.checked);
                setAntiSpamError(false);
              }}
              aria-describedby={antiSpamError ? 'anti-spam-error' : undefined}
              className="size-5 accent-primary"
            />
            {content.antiSpam.label}
            <span aria-hidden="true" className="ml-3 whitespace-pre-line border-l border-[#e2e2e2] pl-3 text-[10px] leading-tight text-content-muted">{content.antiSpam.badge}</span>
          </label>
          {antiSpamError ? <p id="anti-spam-error" role="alert" className="-mt-3 text-sm text-primary">{content.antiSpam.error}</p> : null}
          <Button type="submit" size="xl" className="h-14 w-full rounded-xl text-base font-semibold sm:h-16 sm:text-lg">
            {content.submit} <ArrowRight aria-hidden="true" className="size-5" />
          </Button>
          <p className="flex items-center gap-2 text-lg leading-7 text-[#929196]">
            <LockKeyhole className="size-4 shrink-0" aria-hidden="true" />
            {content.privacy}
          </p>
        </div>
      </form>
      {submitted ? <TrialSuccessMessage content={content.success} onClose={() => setSubmitted(false)} /> : null}
    </>
  );
}
