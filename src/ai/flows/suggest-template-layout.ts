'use server';

/**
 * @fileOverview AI-powered template layout suggestion flow.
 *
 * - suggestTemplateLayout - A function that suggests the optimal placement and styling of placeholders within a template.
 * - SuggestTemplateLayoutInput - The input type for the suggestTemplateLayout function.
 * - SuggestTemplateLayoutOutput - The return type for the suggestTemplateLayout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTemplateLayoutInputSchema = z.object({
  templateType: z
    .string()
    .describe('The type of template to generate (e.g., certificate, mark sheet, poster).'),
  dataFileSchema: z.string().describe(
    'A schema representing the data file, containing information about column names and data types.'
  ),
  sampleData: z
    .string()
    .describe('A JSON string containing a sample row of data from the data file.'),
  existingTemplate: z
    .string()
    .optional()
    .describe('An existing template (JSON string) to be enhanced.'),
});
export type SuggestTemplateLayoutInput = z.infer<typeof SuggestTemplateLayoutInputSchema>;

const SuggestTemplateLayoutOutputSchema = z.object({
  suggestedLayout: z
    .string()
    .describe('A JSON string representing the suggested template layout.'),
  reasoning: z.string().describe('The AI reasoning behind the suggested layout.'),
});
export type SuggestTemplateLayoutOutput = z.infer<typeof SuggestTemplateLayoutOutputSchema>;

export async function suggestTemplateLayout(
  input: SuggestTemplateLayoutInput
): Promise<SuggestTemplateLayoutOutput> {
  return suggestTemplateLayoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTemplateLayoutPrompt',
  input: {schema: SuggestTemplateLayoutInputSchema},
  output: {schema: SuggestTemplateLayoutOutputSchema},
  prompt: `You are an AI assistant that suggests optimal template layouts for various document types.

You will receive the template type, the schema of the data file, a sample row of data, and an optional existing template.

Based on this information, suggest the best placement and styling of placeholders within the template to create a visually appealing and effective document.

Template Type: {{{templateType}}}
Data File Schema: {{{dataFileSchema}}}
Sample Data: {{{sampleData}}}
Existing Template: {{{existingTemplate}}}

Consider factors such as readability, visual hierarchy, and the importance of different data fields.

Reason your decisions step by step and give the suggested layout in JSON format.
`,
});

const suggestTemplateLayoutFlow = ai.defineFlow(
  {
    name: 'suggestTemplateLayoutFlow',
    inputSchema: SuggestTemplateLayoutInputSchema,
    outputSchema: SuggestTemplateLayoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
