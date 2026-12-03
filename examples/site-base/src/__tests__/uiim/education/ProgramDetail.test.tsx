import React from 'react';
import { render, screen } from '@testing-library/react';

import { Default as ProgramDetail } from '@/components/uiim/education/ProgramDetail';

jest.mock('@sitecore-content-sdk/nextjs', () => {
  const ReactLib = require('react');
  return {
    Text: ({ field, tag: Tag = 'span' }: { field?: { value?: string }; tag?: string }) => {
      if (!field?.value) return null;
      return ReactLib.createElement(Tag, {}, field.value);
    },
    RichText: ({ field }: { field?: { value?: string } }) => {
      if (!field?.value) return null;
      return ReactLib.createElement('div', { dangerouslySetInnerHTML: { __html: field.value } });
    },
    useSitecore: () => ({ page: { mode: { isEditing: false } } }),
  };
});

const page = {
  mode: { isEditing: false },
  layout: {
    sitecore: {
      route: {
        fields: {
          pageHeaderTitle: { value: 'Biochemistry PhD Program' },
          pageSummary: { value: 'State-of-the-art facilities for structural biology.' },
          aboutBody: {
            value: '<p>The following areas of research are available in the department:</p><ul><li>Cancer cell signaling in neurological malignancies.</li></ul>',
          },
          curriculumBody: { value: '<p><strong>02203 Molecules to Cells.</strong> <em>5 credits.</em></p>' },
          admissionsBody: { value: '<p>Apply through the Interdisciplinary Program in Biomedical Sciences.</p>' },
        },
      },
    },
  },
};

describe('ProgramDetail', () => {
  beforeAll(() => {
    class MockObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      configurable: true,
      value: MockObserver,
    });
  });

  it('shows the section menu beside the About the Program content', () => {
    render(
      <ProgramDetail
        params={{ styles: '', RenderingIdentifier: 'program-detail' }}
        page={page as never}
        rendering={{ componentName: 'ProgramDetail' } as never}
      />
    );

    expect(screen.getAllByText('Biochemistry PhD Program').length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Program sections' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'About the Program' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Curriculum' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Current Students' })).toBeInTheDocument();
    expect(screen.getByText('Cancer cell signaling in neurological malignancies.')).toBeInTheDocument();
    expect(screen.getByText('02203 Molecules to Cells.')).toBeInTheDocument();
  });
});
