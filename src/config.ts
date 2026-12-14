interface AnthropicApiData {
  apiKey: string;
  model: string;
}

const apiKey: string | undefined = process.env.ANTHROPIC_API_KEY;

if (!apiKey) {
  throw new Error(
    'ANTHROPIC_API_KEY is not properly set. Please add it to your .env file (see .env.example)'
  );
}

const anthropicApiData: AnthropicApiData = {
  apiKey,
  model: 'claude-haiku-5-5'
};

export { anthropicApiData };
