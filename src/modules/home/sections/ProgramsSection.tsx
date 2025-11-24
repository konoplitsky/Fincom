'use client';

import { useI18n } from '@/src/utils/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const ProgramsSection = () => {
  const { formatMessage } = useI18n();

  const programs = [
    {
      id: 'program1',
      title: formatMessage('fincom_programs_program1_title'),
      details: [
        formatMessage('fincom_programs_program1_detail1'),
        formatMessage('fincom_programs_program1_detail2'),
        formatMessage('fincom_programs_program1_detail3')
      ]
    },
    {
      id: 'program2',
      title: formatMessage('fincom_programs_program2_title'),
      details: [
        formatMessage('fincom_programs_program2_detail1'),
        formatMessage('fincom_programs_program2_detail2'),
        formatMessage('fincom_programs_program2_detail3')
      ]
    },
    {
      id: 'program3',
      title: formatMessage('fincom_programs_program3_title'),
      details: [
        formatMessage('fincom_programs_program3_detail1'),
        formatMessage('fincom_programs_program3_detail2'),
        formatMessage('fincom_programs_program3_detail3'),
        formatMessage('fincom_programs_program3_detail4'),
        formatMessage('fincom_programs_program3_detail5'),
        formatMessage('fincom_programs_program3_detail6')
      ]
    },
    {
      id: 'program4',
      title: formatMessage('fincom_programs_program4_title'),
      subtitle: formatMessage('fincom_programs_program4_subtitle'),
      formatTitle: formatMessage('fincom_programs_program4_formatTitle'),
      formats: [
        formatMessage('fincom_programs_program4_format1'),
        formatMessage('fincom_programs_program4_format2'),
        formatMessage('fincom_programs_program4_format3'),
        formatMessage('fincom_programs_program4_format4')
      ],
      details: [
        formatMessage('fincom_programs_program4_detail1'),
        formatMessage('fincom_programs_program4_detail2'),
        formatMessage('fincom_programs_program4_detail3')
      ]
    }
  ];

  return (
    <section id='programs' className='w-full bg-gray-50 py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <p className='text-sm uppercase tracking-[0.3em] text-foreground/50'>
          {formatMessage('fincom_programs_label')}
        </p>
        <h2 className='mt-4 text-3xl font-semibold md:text-4xl'>
          {formatMessage('fincom_programs_title')}
        </h2>
        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2'>
          {programs.map((program) => (
            <Card key={program.id} className='rounded-3xl'>
              <CardHeader>
                <CardTitle className='text-2xl'>{program.title}</CardTitle>
                {program.subtitle && (
                  <p className='mt-2 text-base font-normal text-foreground/80'>
                    {program.subtitle}
                  </p>
                )}
              </CardHeader>
              <CardContent className='space-y-4'>
                {program.formatTitle && (
                  <div>
                    <p className='mb-2 font-medium text-foreground'>{program.formatTitle}</p>
                    <ul className='space-y-1.5'>
                      {program.formats?.map((format, idx) => (
                        <li key={idx} className='text-foreground/80'>
                          {format}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className='space-y-2 text-foreground/80'>
                  {program.details.map((detail, idx) => (
                    <li key={idx}>
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
