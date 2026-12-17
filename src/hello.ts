import { Anthropic } from '@anthropic-ai/sdk';
import { anthropicApiData } from './config.ts';
import { computeCostUSD, type Pricing, type Usage } from './cost.ts';

// Models prices overview 15-Dec-2026 - https://platform.claude.com/docs/en/about-claude/pricing
const PRICING: Pricing = {
  inputPerMillion: 0.1,
  outputPerMillion: 0.5
};

const client = new Anthropic({
  apiKey: anthropicApiData.apiKey
});

const userMessage =
  'A client wants a 2-door melamine wardrobe, 180x60x200 cm. List the main panels with dimensions.';

const response = await client.messages.create({
  model: anthropicApiData.model,
  max_tokens: 2000,
  messages: [
    {
      role: 'user',
      content: userMessage
    }
  ]
});

for (const block of response.content) {
  console.log('Type of every block:', block.type);
  if (block.type === 'text') {
    console.log('Response:', block.text);
  }
}

console.log('Stop Reason:', response.stop_reason);

if (response.stop_reason === 'max_tokens') {
  console.log(
    'Response was cut off due to max_tokens limit. Consider increasing max_tokens for a complete response.'
  );
}

const usage: Usage = {
  inputTokens: response.usage.input_tokens,
  outputTokens: response.usage.output_tokens
};

console.log(
  `input tokens: ${usage.inputTokens} - output tokens: ${usage.outputTokens}`
);

console.log(`Cost in USD: ${computeCostUSD(usage, PRICING)}`);
