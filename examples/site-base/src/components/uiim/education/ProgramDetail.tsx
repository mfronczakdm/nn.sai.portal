'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import {
  RichText as ContentSdkRichText,
  Text,
  useSitecore,
  type Field,
  type RichTextField,
} from '@sitecore-content-sdk/nextjs';

import { cn } from '@/lib/utils';
import type { ComponentProps } from '@/lib/component-props';

type ProgramSection = {
  id: string;
  label: string;
  fieldName: keyof ProgramRouteFields;
};

const PROGRAM_SECTIONS: ProgramSection[] = [
  { id: 'about-the-program', label: 'About the Program', fieldName: 'aboutBody' },
  { id: 'current-students', label: 'Current Students', fieldName: 'currentStudentsBody' },
  { id: 'curriculum', label: 'Curriculum', fieldName: 'curriculumBody' },
  { id: 'admissions', label: 'Admissions', fieldName: 'admissionsBody' },
  { id: 'tuition-and-fees', label: 'Tuition and Fees', fieldName: 'tuitionBody' },
  { id: 'faculty', label: 'Faculty', fieldName: 'facultyBody' },
  { id: 'documents', label: 'Documents', fieldName: 'documentsBody' },
];

export type ProgramRouteFields = {
  pageTitle?: Field<string>;
  pageHeaderTitle?: Field<string>;
  pageSubtitle?: Field<string>;
  pageSummary?: Field<string>;
  Detail?: RichTextField;
  aboutBody?: RichTextField;
  currentStudentsBody?: RichTextField;
  curriculumBody?: RichTextField;
  admissionsBody?: RichTextField;
  tuitionBody?: RichTextField;
  facultyBody?: RichTextField;
  documentsBody?: RichTextField;
};

export type ProgramDetailProps = ComponentProps;

function unwrapField<T extends Field<string> | RichTextField>(raw: unknown): T | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  if ('jsonValue' in raw) {
    const wrapped = raw as { jsonValue?: T };
    return wrapped.jsonValue;
  }
  return raw as T;
}

function textValue(field?: Field<string> | null): string {
  return typeof field?.value === 'string' ? field.value.trim() : '';
}

function richHasContent(field?: RichTextField | null): boolean {
  if (!field?.value) return false;
  return field.value.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim().length > 0;
}

function readRouteFields(raw: unknown): ProgramRouteFields {
  const bag = (raw ?? {}) as Record<string, unknown>;
  return {
    pageTitle: unwrapField<Field<string>>(bag.pageTitle),
    pageHeaderTitle: unwrapField<Field<string>>(bag.pageHeaderTitle),
    pageSubtitle: unwrapField<Field<string>>(bag.pageSubtitle),
    pageSummary: unwrapField<Field<string>>(bag.pageSummary),
    Detail: unwrapField<RichTextField>(bag.Detail),
    aboutBody: unwrapField<RichTextField>(bag.aboutBody),
    currentStudentsBody: unwrapField<RichTextField>(bag.currentStudentsBody),
    curriculumBody: unwrapField<RichTextField>(bag.curriculumBody),
    admissionsBody: unwrapField<RichTextField>(bag.admissionsBody),
    tuitionBody: unwrapField<RichTextField>(bag.tuitionBody),
    facultyBody: unwrapField<RichTextField>(bag.facultyBody),
    documentsBody: unwrapField<RichTextField>(bag.documentsBody),
  };
}

const richTextClassName =
  'text-foreground/85 font-body space-y-4 text-base leading-relaxed [&_li]:leading-relaxed [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p+p]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5';

const ProgramDetailEmpty = (): JSX.Element => (
  <div className="component program-detail">
    <div className="component-content">
      <span className="is-empty-hint">ProgramDetail</span>
    </div>
  </div>
);

export const Default = ({ params, page: pageProp }: ProgramDetailProps): JSX.Element => {
  const { page: sitecorePage } = useSitecore();
  const page = pageProp?.layout?.sitecore?.route ? pageProp : sitecorePage || pageProp;
  const isEditing = Boolean(page?.mode?.isEditing);
  const { styles, RenderingIdentifier } = params || {};
  const fields = readRouteFields(page?.layout?.sitecore?.route?.fields);
  const titleField = textValue(fields.pageHeaderTitle) ? fields.pageHeaderTitle : fields.pageTitle;
  const title = textValue(titleField);
  const [activeId, setActiveId] = useState(PROGRAM_SECTIONS[0].id);

  const visibleSections = PROGRAM_SECTIONS;
  const visibleSectionKey = PROGRAM_SECTIONS.map((section) => section.id).join('|');

  useEffect(() => {
    if (!visibleSectionKey) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.15, 0.4] }
    );
    visibleSectionKey.split('|').forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [visibleSectionKey]);

  const hasIntro = Boolean(
    title || textValue(fields.pageSubtitle) || textValue(fields.pageSummary) || richHasContent(fields.Detail)
  );
  if (!hasIntro && visibleSections.length === 0) {
    return <ProgramDetailEmpty />;
  }

  const selectSection = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article
      className={cn('@container w-full px-4 py-8 md:px-8 md:py-12', styles)}
      id={RenderingIdentifier}
    >
      <div className="mx-auto max-w-6xl">
        {(title || isEditing) && titleField && (
          <Text
            tag="h1"
            field={titleField}
            className="text-primary font-heading text-3xl font-semibold tracking-tight md:text-4xl"
          />
        )}
        {(textValue(fields.pageSubtitle) || isEditing) && fields.pageSubtitle && (
          <Text
            tag="p"
            field={fields.pageSubtitle}
            className="text-muted-foreground mt-3 text-lg"
          />
        )}
        {(textValue(fields.pageSummary) || isEditing) && fields.pageSummary && (
          <Text
            tag="p"
            field={fields.pageSummary}
            className="text-foreground/85 font-body mt-6 max-w-4xl text-base leading-relaxed whitespace-pre-wrap"
          />
        )}
        {(richHasContent(fields.Detail) || isEditing) && fields.Detail && (
          <ContentSdkRichText field={fields.Detail} className={cn(richTextClassName, 'mt-8 max-w-4xl')} />
        )}

        {visibleSections.length > 0 && (
          <div className="mt-10 grid items-start gap-6 @lg:grid-cols-[17rem_minmax(0,1fr)] @lg:gap-8">
            <nav
              aria-label="Program sections"
              className="border-border bg-card @lg:sticky @lg:top-24 rounded-md border p-4 shadow-sm"
            >
              {(title || isEditing) && titleField && (
                <Text
                  tag="p"
                  field={titleField}
                  className="text-primary font-heading mb-3 text-lg leading-snug font-semibold"
                />
              )}
              <ul className="flex flex-col">
                {visibleSections.map((section) => {
                  const isActive = section.id === activeId;
                  return (
                    <li key={section.id} className="relative">
                      <button
                        type="button"
                        className={cn(
                          'w-full py-2 pr-6 text-left text-sm transition-colors',
                          isActive ? 'text-primary font-semibold' : 'text-foreground/80 hover:text-primary'
                        )}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => selectSection(section.id)}
                      >
                        {section.label}
                      </button>
                      <span
                        aria-hidden
                        className={cn(
                          'absolute top-1/2 right-0 size-3 -translate-y-1/2 rounded-full border-2',
                          isActive ? 'border-primary bg-primary' : 'border-border bg-background'
                        )}
                      />
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="min-w-0 space-y-12">
              {visibleSections.map((section) => {
                const body = fields[section.fieldName] as RichTextField | undefined;
                return (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="text-foreground font-heading text-2xl font-semibold tracking-tight">
                      {section.label}
                    </h2>
                    {body && (richHasContent(body) || isEditing) && (
                      <ContentSdkRichText field={body} className={cn(richTextClassName, 'mt-4')} />
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
