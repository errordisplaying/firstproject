import React, { useState, useEffect, useRef } from 'react';
import { ChefHat, Clock, Search, Beaker, Plus, X, Camera, Undo, Download, List, AlertCircle, Activity } from 'lucide-react';

const SousChef = () => {
  const [mode, setMode] = useState('recipe'); // 'recipe' or 'testKitchen'
  const [ingredients, setIngredients] = useState('');
  const [timeAvailable, setTimeAvailable] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [strictness, setStrictness] = useState('strict'); // 'strict' or 'flexible'
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [recipeData, setRecipeData] = useState(null); // For structured recipe data
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  // Test Kitchen state
  const [tkDishName, setTkDishName] = useState('');
  const [tkIngredients, setTkIngredients] = useState([]);
  const [tkIterations, setTkIterations] = useState([]);
  const [tkCommand, setTkCommand] = useState('');
  const [tkActive, setTkActive] = useState(false);
  const [tkSessionId, setTkSessionId] = useState(null);

  const commandInputRef = useRef(null);
  const responseEndRef = useRef(null);

  // Check for API key on mount
  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    // Check environment variable first
    const envKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (envKey && envKey !== 'your_api_key_here') {
      setApiKey(envKey);
      return;
    }

    // Check stored key
    try {
      const result = await window.storage.get('anthropic-api-key');
      if (result?.value) {
        setApiKey(result.value);
      } else {
        setShowApiKeyInput(true);
      }
    } catch (error) {
      console.error('Failed to load API key:', error);
      setShowApiKeyInput(true);
    }
  };

  const saveApiKey = async (key) => {
    try {
      await window.storage.set('anthropic-api-key', key);
      setApiKey(key);
      setShowApiKeyInput(false);
    } catch (error) {
      console.error('Failed to save API key:', error);
      alert('Failed to save API key. Please try again.');
    }
  };

  // Smart ingredient parser - handles commas, newlines, "and", and spaces
  const parseIngredients = (text) => {
    if (!text || !text.trim()) return [];

    // First, split by newlines, commas, or "and"
    let items = text
      .split(/[\n,]|(?:\s+and\s+)/gi)
      .map(item => item.trim())
      .filter(Boolean);

    // If we only got one item and it has multiple words, try splitting by spaces
    // But be smart - don't split if words form common multi-word ingredients
    if (items.length === 1 && items[0].split(/\s+/).length > 3) {
      const multiWordIngredients = [
        'olive oil', 'soy sauce', 'fish sauce', 'coconut milk', 'chicken breast',
        'ground beef', 'pork chop', 'green beans', 'bell pepper', 'sweet potato',
        'brown rice', 'white rice', 'black pepper', 'sea salt', 'garlic powder',
        'onion powder', 'red onion', 'green onion', 'cherry tomatoes'
      ];

      const text = items[0].toLowerCase();
      let hasMultiWord = multiWordIngredients.some(ing => text.includes(ing));

      // If no multi-word ingredients detected, split by spaces
      if (!hasMultiWord) {
        items = items[0].split(/\s+/).filter(Boolean);
      }
    }

    return items;
  };

  // Load Test Kitchen session on mount
  useEffect(() => {
    loadTestKitchenSession();
  }, []);

  // Auto-scroll to bottom of response
  useEffect(() => {
    responseEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [response]);

  const loadTestKitchenSession = async () => {
    try {
      const result = await window.storage.get('tk-active-session');
      if (result?.value) {
        const session = JSON.parse(result.value);
        setTkDishName(session.dishName);
        setTkIngredients(session.ingredients);
        setTkIterations(session.iterations);
        setTkActive(true);
        setTkSessionId(session.id);
        setMode('testKitchen');
      }
    } catch (error) {
      console.log('No active session found');
    }
  };

  const saveTestKitchenSession = async (dishName, ingredients, iterations) => {
    const session = {
      id: tkSessionId || Date.now().toString(),
      dishName,
      ingredients,
      iterations,
      lastUpdated: new Date().toISOString()
    };
    try {
      await window.storage.set('tk-active-session', JSON.stringify(session));
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  };

  /**
   * ROBUST JSON PARSING SYSTEM
   *
   * This function handles the AI's response and extracts recipe JSON with multiple fallback strategies.
   */
  const parseRecipeJSON = (responseText) => {
    // Strategy 1: Try to extract JSON from anywhere in the response
    let cleanText = responseText.trim();

    // Remove markdown code fences
    cleanText = cleanText.replace(/```json\s*/gi, '');
    cleanText = cleanText.replace(/```\s*/g, '');

    // Strategy 2: Find JSON object boundaries
    const firstBrace = cleanText.indexOf('{');
    const lastBrace = cleanText.lastIndexOf('}');

    if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
      throw new Error('No valid JSON object found in response');
    }

    let jsonStr = cleanText.substring(firstBrace, lastBrace + 1);

    // Strategy 3: Try to parse
    try {
      const parsed = JSON.parse(jsonStr);
      return parsed;
    } catch (e) {
      // Strategy 4: Try to fix common JSON issues
      jsonStr = jsonStr.replace(/,(\s*[}\]])/g, '$1');
      jsonStr = jsonStr.replace(/'/g, '"');
      jsonStr = jsonStr.replace(/\/\/.*$/gm, '');
      jsonStr = jsonStr.replace(/\/\*[\s\S]*?\*\//g, '');

      try {
        return JSON.parse(jsonStr);
      } catch (e2) {
        // Strategy 5: Last resort - try to extract just the recipes array
        const recipesMatch = jsonStr.match(/"recipes"\s*:\s*\[([\s\S]*)\]/);
        if (recipesMatch) {
          try {
            const recipesArray = JSON.parse('[' + recipesMatch[1] + ']');
            return { recipes: recipesArray };
          } catch (e3) {
            console.error('All parsing strategies failed:', e3);
            throw new Error('Could not parse recipes from response');
          }
        }
        throw e2;
      }
    }
  };

  const validateRecipeData = (data) => {
    if (!data || typeof data !== 'object') {
      return { valid: false, error: 'Response is not an object' };
    }

    if (!data.recipes || !Array.isArray(data.recipes)) {
      return { valid: false, error: 'No recipes array found' };
    }

    if (data.recipes.length === 0) {
      return { valid: false, error: 'Recipes array is empty' };
    }

    // Validate each recipe has minimum required fields
    for (let i = 0; i < data.recipes.length; i++) {
      const recipe = data.recipes[i];
      if (!recipe.name) {
        return { valid: false, error: `Recipe ${i + 1} missing name` };
      }
      if (!recipe.description) {
        return { valid: false, error: `Recipe ${i + 1} missing description` };
      }
      if (!recipe.steps || !Array.isArray(recipe.steps) || recipe.steps.length === 0) {
        return { valid: false, error: `Recipe ${i + 1} missing or empty steps` };
      }
    }

    return { valid: true };
  };

  const callClaude = async (userMessage, systemPrompt = '') => {
    if (!apiKey) {
      throw new Error('API key not set. Please configure your Anthropic API key.');
    }

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          system: systemPrompt,
          messages: [{ role: "user", content: userMessage }]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API request failed');
      }

      const data = await response.json();
      return data.content.map(item => item.type === "text" ? item.text : "").join("\n");
    } catch (error) {
      console.error('Claude API error:', error);
      throw error;
    }
  };

  const fetchRecipeImage = async (dishName) => {
    try {
      const cleanDish = dishName.toLowerCase()
        .replace(/classic|traditional|authentic|homemade|easy|quick|simple/gi, '')
        .trim();

      const query = encodeURIComponent(cleanDish);
      const imageUrl = `https://source.unsplash.com/600x400/?${query}`;

      const testImg = new Image();
      testImg.src = imageUrl;

      return new Promise((resolve) => {
        testImg.onload = () => resolve(imageUrl);
        testImg.onerror = () => {
          const fallbackQuery = encodeURIComponent(cleanDish.split(' ')[0]);
          resolve(`https://source.unsplash.com/600x400/?${fallbackQuery},food,dish`);
        };

        setTimeout(() => {
          resolve(`https://source.unsplash.com/600x400/?${query},food`);
        }, 2000);
      });
    } catch (error) {
      console.error('Failed to fetch image:', error);
      return `https://source.unsplash.com/600x400/?food,delicious,meal`;
    }
  };

  const findRecipes = async () => {
    if (!ingredients.trim()) {
      setResponse("Please list your ingredients first!");
      setRecipeData(null);
      return;
    }

    if (!apiKey) {
      setShowApiKeyInput(true);
      setResponse("Please configure your API key first!");
      return;
    }

    setLoading(true);
    setResponse('');
    setRecipeData(null);

    const strictPrompt = `You are Sous Chef, a friendly kitchen companion. CRITICAL RULE: Only use ingredients explicitly listed by the user. Never assume common items like salt, pepper, oil, or water unless specifically mentioned. If no exact recipe matches, suggest simple variations or techniques that work with ONLY the listed ingredients.`;

    const flexiblePrompt = `You are Sous Chef, a friendly kitchen companion. The user has listed their main ingredients. You can suggest recipes using these ingredients as the base, and may include common pantry staples (salt, pepper, oil, butter, garlic, onions) if they enhance the dish. Be transparent about any additional ingredients suggested.`;

    const systemPrompt = `${strictness === 'strict' ? strictPrompt : flexiblePrompt}

CRITICAL JSON FORMATTING RULES - FOLLOW EXACTLY:
1. Your response MUST be PURE JSON only - no explanations, preamble, or markdown
2. Start with { and end with } - nothing before or after
3. Use double quotes for all strings, never single quotes
4. No trailing commas anywhere
5. Ensure all brackets and braces are properly closed

Required JSON structure (use this exact format):
{
  "recipes": [
    {
      "name": "Recipe Name Here",
      "description": "One sentence describing the dish",
      "prepTime": "10 minutes",
      "cookTime": "20 minutes",
      "steps": [
        "Clear instruction for step 1",
        "Clear instruction for step 2",
        "Clear instruction for step 3"
      ],
      "whyItWorks": "Why this recipe works with their ingredients",
      "nutrition": {
        "calories": 450,
        "protein": "25g",
        "carbs": "40g",
        "fat": "15g"
      }
    }
  ]
}

IMPORTANT:
- Always include 2-3 recipes minimum
- Each recipe MUST have all fields: name, description, prepTime, cookTime, steps (minimum 3), whyItWorks, nutrition
- Steps must be an array of strings, minimum 3 steps
- All times should be strings like "15 minutes" or "1 hour"
- Calories should be a number, other nutrition values should be strings with units`;

    const userMessage = `I have these ingredients: ${ingredients}${timeAvailable ? `\nTime available: ${timeAvailable}` : ''}${cuisine ? `\nCuisine preference: ${cuisine}` : ''}\n\n${strictness === 'strict' ? 'Find me 2-3 recipes that use ONLY these ingredients (no additions).' : 'Find me 2-3 recipes using these as the main ingredients. You may include common pantry staples if needed.'}\n\nIMPORTANT: Return ONLY the JSON object with no preamble, explanation, or markdown formatting. Start your response with { and end with }. No text before or after the JSON.`;

    try {
      const result = await callClaude(userMessage, systemPrompt);

      console.log('Raw API Response:', result);

      const data = parseRecipeJSON(result);
      const validation = validateRecipeData(data);

      if (!validation.valid) {
        console.error('Validation failed:', validation.error);
        throw new Error(validation.error);
      }

      const recipesWithImages = await Promise.all(
        data.recipes.map(async (recipe) => ({
          ...recipe,
          image: await fetchRecipeImage(recipe.name)
        }))
      );

      setRecipeData({ recipes: recipesWithImages });
      setResponse('');
    } catch (error) {
      console.error('Recipe error:', error);
      setResponse(`I had trouble creating recipes. Error: ${error.message}\n\nPlease try again with different ingredients or check your API key.`);
    } finally {
      setLoading(false);
    }
  };

  const startTestKitchen = async () => {
    if (!tkDishName.trim() || tkIngredients.length === 0) {
      setResponse("Please provide a dish name and at least one ingredient to start!");
      return;
    }

    const newSessionId = Date.now().toString();
    setTkSessionId(newSessionId);
    setTkActive(true);
    setTkIterations([]);

    await saveTestKitchenSession(tkDishName, tkIngredients, []);

    const dishImage = await fetchRecipeImage(tkDishName);

    setResponse(`🧪 Test Kitchen started for: **${tkDishName}**\n\n![${tkDishName}](${dishImage})\n\nAvailable ingredients: ${tkIngredients.join(', ')}\n\nI'm ready to help you iterate! Use commands like:\n- "taste: it needs more heat"\n- "adjust: added 1 tsp chili flakes"\n- "note: smells amazing"\n- "add: garlic (2 cloves)"\n- "status" for a quick overview`);
  };

  const renderMarkdownResponse = (text) => {
    const parts = [];
    const imageRegex = /!\[(.*?)\]\((.*?)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = imageRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.slice(lastIndex, match.index)
        });
      }

      parts.push({
        type: 'image',
        alt: match[1],
        src: match[2]
      });

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.slice(lastIndex)
      });
    }

    return parts.length > 0 ? parts : [{ type: 'text', content: text }];
  };

  const processTestKitchenCommand = async () => {
    if (!tkCommand.trim()) return;

    const cmd = tkCommand.trim();
    setTkCommand('');
    setLoading(true);

    let newResponse = '';
    const updatedIterations = [...tkIterations];

    try {
      if (cmd.toLowerCase().startsWith('note:')) {
        const note = cmd.substring(5).trim();
        updatedIterations.push({
          type: 'note',
          content: note,
          timestamp: new Date().toISOString()
        });
        newResponse = `📝 Noted: ${note}`;
      } else if (cmd.toLowerCase().startsWith('taste:')) {
        const feedback = cmd.substring(6).trim();
        updatedIterations.push({
          type: 'taste',
          content: feedback,
          timestamp: new Date().toISOString()
        });

        const systemPrompt = `You are Sous Chef in Test Kitchen mode. The user has ${tkIngredients.join(', ')} available. Suggest 1-3 precise adjustments using ONLY these ingredients. Be concise and actionable.`;
        const aiResponse = await callClaude(`Current ingredients: ${tkIngredients.join(', ')}\nTaste feedback: ${feedback}\n\nSuggest adjustments using ONLY listed ingredients.`, systemPrompt);
        const techniqueImage = await fetchRecipeImage(`cooking technique adjustment`);
        newResponse = `👅 Tasting note recorded: ${feedback}\n\n![Technique](${techniqueImage})\n\n${aiResponse}`;
      } else if (cmd.toLowerCase().startsWith('adjust:')) {
        const adjustment = cmd.substring(7).trim();
        updatedIterations.push({
          type: 'adjustment',
          content: adjustment,
          timestamp: new Date().toISOString()
        });
        newResponse = `⚙️ Adjustment logged: ${adjustment}`;
      } else if (cmd.toLowerCase().startsWith('add:')) {
        const match = cmd.match(/add:\s*(.+?)(?:\s*\((.+?)\))?$/i);
        if (match) {
          const ingredient = match[1].trim();
          const amount = match[2]?.trim();
          const entry = amount ? `${ingredient} (${amount})` : ingredient;
          const newIngredients = [...tkIngredients, entry];
          setTkIngredients(newIngredients);
          await saveTestKitchenSession(tkDishName, newIngredients, updatedIterations);
          newResponse = `➕ Added to pantry: ${entry}\n\nUpdated ingredients: ${newIngredients.join(', ')}`;
        }
      } else if (cmd.toLowerCase().startsWith('remove:')) {
        const ingredient = cmd.substring(7).trim().toLowerCase();
        const newIngredients = tkIngredients.filter(i => !i.toLowerCase().includes(ingredient));
        setTkIngredients(newIngredients);
        await saveTestKitchenSession(tkDishName, newIngredients, updatedIterations);
        newResponse = `➖ Removed from pantry\n\nRemaining ingredients: ${newIngredients.join(', ')}`;
      } else if (cmd.toLowerCase() === 'undo') {
        if (updatedIterations.length > 0) {
          updatedIterations.pop();
          newResponse = `↩️ Last action undone`;
        } else {
          newResponse = `Nothing to undo`;
        }
      } else if (cmd.toLowerCase() === 'status') {
        const lastActions = updatedIterations.slice(-3).map(it =>
          `- ${it.type}: ${it.content.substring(0, 50)}${it.content.length > 50 ? '...' : ''}`
        ).join('\n');

        const statusImage = await fetchRecipeImage(tkDishName);
        newResponse = `📊 **Status Update**\n\n![${tkDishName}](${statusImage})\n\n**Dish:** ${tkDishName}\n**Ingredients:** ${tkIngredients.join(', ')}\n**Total iterations:** ${updatedIterations.length}\n\n**Recent actions:**\n${lastActions || 'No actions yet'}`;
      } else if (cmd.toLowerCase() === 'export summary') {
        const summary = `# ${tkDishName} - Test Kitchen Summary\n\n**Created:** ${new Date().toLocaleString()}\n**Final Ingredients:** ${tkIngredients.join(', ')}\n\n## Iteration Log\n\n${updatedIterations.map((it, idx) => {
          const time = new Date(it.timestamp).toLocaleTimeString();
          return `**${idx + 1}.** [${time}] ${it.type.toUpperCase()}: ${it.content}`;
        }).join('\n\n')}\n\n## Notes\n- Total iterations: ${updatedIterations.length}`;
        newResponse = `✅ **Export Complete**\n\n${summary}`;
      } else {
        const systemPrompt = `You are Sous Chef in Test Kitchen mode for "${tkDishName}". Available ingredients: ${tkIngredients.join(', ')}. Provide suggestions using ONLY these ingredients. Be concise and actionable.`;
        const aiResponse = await callClaude(cmd, systemPrompt);
        const queryImage = await fetchRecipeImage(`${tkDishName} cooking`);
        newResponse = `![Suggestion](${queryImage})\n\n${aiResponse}`;
      }

      setTkIterations(updatedIterations);
      await saveTestKitchenSession(tkDishName, tkIngredients, updatedIterations);
      setResponse(prev => prev + '\n\n' + newResponse);
    } catch (error) {
      setResponse(prev => prev + '\n\n' + `Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addIngredientChip = () => {
    if (!ingredients.trim()) return;

    const items = parseIngredients(ingredients);
    setTkIngredients(prev => [...new Set([...prev, ...items])]);
    setIngredients('');
  };

  const removeIngredientChip = (ingredient) => {
    setTkIngredients(prev => prev.filter(i => i !== ingredient));
  };

  const endTestKitchen = async () => {
    try {
      await window.storage.delete('tk-active-session');
    } catch (error) {
      console.error('Failed to clear session:', error);
    }
    setTkActive(false);
    setTkDishName('');
    setTkIngredients([]);
    setTkIterations([]);
    setTkSessionId(null);
    setResponse('');
  };

  // API Key Input Modal
  if (showApiKeyInput) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#FFF8F0] to-[#F5E6D3]">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 border-3 border-[#D4A574]">
          <div className="text-center mb-6">
            <ChefHat className="w-16 h-16 text-[#8B5A3C] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-[#8B5A3C] mb-2">Welcome to Sous Chef!</h2>
            <p className="text-[#6B4423]">Please enter your Anthropic API key to get started.</p>
          </div>

          <div className="space-y-4">
            <input
              type="password"
              placeholder="sk-ant-..."
              className="w-full px-4 py-3 bg-white border-2 border-[#D4A574] text-[#8B5A3C] rounded-2xl focus:border-[#8B5A3C] transition-all"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  saveApiKey(e.target.value);
                }
              }}
            />
            <button
              onClick={(e) => {
                const input = e.target.previousElementSibling;
                if (input.value) saveApiKey(input.value);
              }}
              className="w-full bg-gradient-to-br from-[#8B5A3C] to-[#6B4423] text-white py-3 px-6 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Save API Key
            </button>
            <p className="text-xs text-[#6B4423] text-center">
              Get your API key from <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer" className="underline">console.anthropic.com</a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative p-4 sm:p-8">
      {/* Natural Textured Background */}
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=1920&q=80')",
          opacity: 0.15
        }}
      />
      {/* Warm Paper Texture Overlay */}
      <div
        className="fixed inset-0"
        style={{
          background: "linear-gradient(135deg, #FFF8F0 0%, #F5E6D3 50%, #EBD4B9 100%)"
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 fade-in">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-[#FFF8F0] to-[#F5E6D3] rounded-3xl shadow-lg border-3 border-[#D4A574]">
              <ChefHat className="w-14 h-14 text-[#8B5A3C]" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-7xl font-bold font-caveat text-[#8B5A3C] mb-2" style={{textShadow: '2px 2px 0px rgba(212, 165, 116, 0.3)'}}>Sous Chef</h1>
          <p className="text-xl font-dm-sans text-[#6B4423] font-medium italic">The kitchen assistant that actually listens</p>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-4 mb-8 p-3">
          <button
            onClick={() => setMode('recipe')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-dm-sans font-semibold transition-all border-2 ${
              mode === 'recipe'
                ? 'bg-gradient-to-br from-[#8B5A3C] to-[#6B4423] text-white border-[#5A3621] shadow-lg'
                : 'text-[#8B5A3C] bg-[#FFFBF5] border-[#D4A574] hover:bg-[#FFF8F0] shadow-md'
            }`}
          >
            <Search className="w-5 h-5" />
            Find Recipes
          </button>
          <button
            onClick={() => setMode('testKitchen')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-dm-sans font-semibold transition-all border-2 ${
              mode === 'testKitchen'
                ? 'bg-gradient-to-br from-[#8B5A3C] to-[#6B4423] text-white border-[#5A3621] shadow-lg'
                : 'text-[#8B5A3C] bg-[#FFFBF5] border-[#D4A574] hover:bg-[#FFF8F0] shadow-md'
            }`}
          >
            <Beaker className="w-5 h-5" />
            Test Kitchen
          </button>
        </div>

        {/* Recipe Finder Mode */}
        {mode === 'recipe' && (
          <div className="space-y-6 fade-in">
            <div className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-xl p-6 sm:p-8 border-3 border-[#D4A574]">
              <h2 className="text-4xl font-bold font-caveat text-[#8B5A3C] mb-6">What's in your kitchen?</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium font-dm-sans text-[#4A3235] mb-2">
                    Ingredients (required)
                  </label>
                  <textarea
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="List your ingredients any way you like: chicken breast tomatoes onion garlic (or use commas, newlines, 'and' - whatever works!)"
                    className="w-full px-4 py-3 bg-white border-3 border-[#D4A574] text-[#8B5A3C] placeholder-[#C89950]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] focus:shadow-lg transition-all resize-none"
                    rows={3}
                  />
                  <p className="text-xs text-[#6B4423] font-dm-sans mt-1 italic">
                    💡 Tip: No commas needed! Just type naturally
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium font-dm-sans text-[#8B5A3C] mb-2">
                    Ingredient Flexibility
                  </label>
                  <select
                    value={strictness}
                    onChange={(e) => setStrictness(e.target.value)}
                    className="w-full px-4 py-3 bg-white border-3 border-[#D4A574] text-[#8B5A3C] rounded-2xl font-dm-sans focus:border-[#8B5A3C] focus:shadow-lg transition-all cursor-pointer"
                  >
                    <option value="strict">Strict - Only use ingredients I listed</option>
                    <option value="flexible">Flexible - Can add common pantry staples</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium font-dm-sans text-[#8B5A3C] mb-2">
                      Time Available
                    </label>
                    <input
                      type="text"
                      value={timeAvailable}
                      onChange={(e) => setTimeAvailable(e.target.value)}
                      placeholder="e.g., 30 minutes, 1 hour..."
                      className="w-full px-4 py-3 bg-white border-3 border-[#D4A574] text-[#8B5A3C] placeholder-[#C89950]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] focus:shadow-lg transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-dm-sans text-[#8B5A3C] mb-2">
                      Cuisine Type
                    </label>
                    <input
                      type="text"
                      value={cuisine}
                      onChange={(e) => setCuisine(e.target.value)}
                      placeholder="e.g., Italian, Thai, Mexican..."
                      className="w-full px-4 py-3 bg-white border-3 border-[#D4A574] text-[#8B5A3C] placeholder-[#C89950]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] focus:shadow-lg transition-all"
                    />
                  </div>
                </div>

                <button
                  onClick={findRecipes}
                  disabled={loading}
                  className="w-full bg-gradient-to-br from-[#8B5A3C] to-[#6B4423] text-white py-4 px-6 rounded-2xl font-bold font-dm-sans text-lg shadow-lg hover:shadow-xl hover:from-[#6B4423] hover:to-[#5A3621] transform hover:-translate-y-1 transition-all border-3 border-[#5A3621] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      Cooking up some suggestions...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Search className="w-5 h-5" />
                      Search
                    </span>
                  )}
                </button>
              </div>
            </div>

            {loading && mode === 'recipe' && (
              <div className="space-y-6 fade-in">
                {[1, 2].map((n) => (
                  <div key={n} className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-2xl overflow-hidden border-3 border-[#D4A574]">
                    <div className="relative h-64">
                      <div className="shimmer h-full w-full bg-gradient-to-r from-[#F5E6D3] via-white to-[#F5E6D3]" />
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="shimmer h-8 w-3/4 rounded bg-[#EBD4B9]" />
                      <div className="shimmer h-4 w-full rounded bg-[#EBD4B9]" />
                      <div className="shimmer h-4 w-5/6 rounded bg-[#EBD4B9]" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(recipeData || response) && (
              <div className="fade-in">
                {recipeData && recipeData.recipes && Array.isArray(recipeData.recipes) ? (
                  <div className="space-y-6">
                    <h3 className="text-4xl font-bold font-caveat text-[#8B5A3C] mb-6">Here's what I found:</h3>
                    {recipeData.recipes.map((recipe, idx) => (
                      <div key={idx} className="recipe-card rounded-3xl shadow-2xl overflow-hidden relative h-[500px] group border-3 border-[#D4A574]">
                        {/* Recipe Image with Overlay */}
                        <img
                          src={recipe.image}
                          alt={recipe.name}
                          className="recipe-image w-full h-full object-cover absolute inset-0"
                          onError={(e) => {
                            const fallbacks = [
                              `https://source.unsplash.com/600x400/?${encodeURIComponent(recipe.name.split(' ')[0])},food`,
                              `https://source.unsplash.com/600x400/?pasta,food`,
                              `https://source.unsplash.com/600x400/?meal,cuisine`,
                              `https://source.unsplash.com/600x400/?restaurant,food,dish`
                            ];

                            const currentSrc = e.target.src;
                            const currentIndex = fallbacks.findIndex(fb => currentSrc.includes(fb.split('?')[1]?.split(',')[0]));

                            if (currentIndex < fallbacks.length - 1) {
                              e.target.src = fallbacks[currentIndex + 1];
                            }
                          }}
                        />

                        {/* Dark gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                        {/* Content Overlay */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                          {/* Top Section - Nutrition Badges */}
                          <div className="flex justify-between items-start">
                            {recipe.nutrition && recipe.nutrition.calories && (
                              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                <span className="text-2xl">⭐</span>
                                <span className="font-bold text-[#8B5A3C] font-dm-sans">{recipe.nutrition.calories}</span>
                              </div>
                            )}

                            {recipe.nutrition && recipe.nutrition.protein && (
                              <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                                <span className="font-semibold text-[#8B5A3C] font-dm-sans text-sm">{recipe.nutrition.protein} protein</span>
                              </div>
                            )}
                          </div>

                          {/* Bottom Section - Recipe Info */}
                          <div className="space-y-3">
                            <h4 className="text-4xl font-bold font-caveat text-white leading-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.8)'}}>
                              {recipe.name}
                            </h4>

                            <p className="text-white/90 font-dm-sans text-base line-clamp-2">
                              {recipe.description}
                            </p>

                            {/* Time and Stats Row */}
                            <div className="flex items-center gap-4 text-white/90 font-dm-sans text-sm">
                              {recipe.prepTime && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{recipe.prepTime}</span>
                                </div>
                              )}
                              {recipe.cookTime && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{recipe.cookTime}</span>
                                </div>
                              )}
                            </div>

                            {/* Expand Button */}
                            <button
                              onClick={() => {
                                const card = document.getElementById(`recipe-details-${idx}`);
                                if (card) {
                                  card.classList.toggle('expanded');
                                }
                              }}
                              className="w-full bg-[#8B5A3C] hover:bg-[#6B4423] text-white py-3 px-6 rounded-2xl font-bold font-dm-sans transition-all shadow-lg"
                            >
                              View Recipe
                            </button>
                          </div>
                        </div>

                        {/* Hidden Details Section */}
                        <div id={`recipe-details-${idx}`} className="recipe-details absolute inset-0 bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] translate-y-full transition-transform duration-500 overflow-y-auto border-3 border-[#D4A574] rounded-3xl">
                          <div className="p-6 space-y-4">
                            <button
                              onClick={() => {
                                const card = document.getElementById(`recipe-details-${idx}`);
                                if (card) {
                                  card.classList.remove('expanded');
                                }
                              }}
                              className="absolute top-4 right-4 w-10 h-10 bg-[#8B5A3C] text-white rounded-full flex items-center justify-center hover:bg-[#6B4423] transition-all shadow-lg z-10"
                            >
                              <X className="w-5 h-5" />
                            </button>

                            <h4 className="text-3xl font-bold font-caveat text-[#8B5A3C] pr-12">{recipe.name}</h4>

                            {recipe.nutrition && (recipe.nutrition.carbs || recipe.nutrition.fat) && (
                              <div className="bg-white/80 rounded-2xl p-4 border-2 border-[#D4A574] shadow-lg">
                                <div className="flex items-center gap-2 mb-3">
                                  <Activity className="w-4 h-4 text-[#8B5A3C]" />
                                  <h6 className="text-sm font-semibold text-[#8B5A3C] font-dm-sans">Nutrition Facts</h6>
                                </div>
                                <div className="flex gap-6">
                                  {recipe.nutrition.carbs && (
                                    <div className="text-center">
                                      <div className="text-sm text-[#6B4423] font-dm-sans">Carbs</div>
                                      <div className="text-xl font-semibold text-[#8B5A3C] font-dm-sans">{recipe.nutrition.carbs}</div>
                                    </div>
                                  )}
                                  {recipe.nutrition.fat && (
                                    <div className="text-center">
                                      <div className="text-sm text-[#6B4423] font-dm-sans">Fat</div>
                                      <div className="text-xl font-semibold text-[#8B5A3C] font-dm-sans">{recipe.nutrition.fat}</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {recipe.whyItWorks && (
                              <div className="bg-white/80 border-2 border-[#D4A574] rounded-2xl p-4 shadow-lg">
                                <p className="font-dm-sans text-sm text-[#8B5A3C]">
                                  <strong className="text-[#8B5A3C]">Why it works:</strong> {recipe.whyItWorks}
                                </p>
                              </div>
                            )}

                            {recipe.steps && recipe.steps.length > 0 && (
                              <div>
                                <h5 className="text-2xl font-bold font-caveat text-[#8B5A3C] mb-3">Steps:</h5>
                                <ol className="space-y-2 font-dm-sans text-[#8B5A3C]">
                                  {recipe.steps.map((step, stepIdx) => (
                                    <li key={stepIdx} className="flex gap-3">
                                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#D4A574] text-black flex items-center justify-center text-sm font-bold shadow-lg border-2 border-[#8B5A3C]">
                                        {stepIdx + 1}
                                      </span>
                                      <span className="flex-1">{step}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : response ? (
                  <div className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-lg p-6 sm:p-8 border-3 border-[#D4A574]">
                    <div className="font-dm-sans text-[#7A594F] whitespace-pre-wrap">
                      {response}
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}

        {/* Test Kitchen Mode */}
        {mode === 'testKitchen' && (
          <div className="space-y-6 fade-in">
            {!tkActive ? (
              <div className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-xl p-6 sm:p-8 border-3 border-[#D4A574]">
                <h2 className="text-3xl font-bold font-caveat text-[#8B5A3C] mb-6">Start a Test Kitchen Session</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium font-dm-sans text-[#4A3235] mb-2">
                      Dish Name
                    </label>
                    <input
                      type="text"
                      value={tkDishName}
                      onChange={(e) => setTkDishName(e.target.value)}
                      placeholder="e.g., Spicy Tomato Pasta"
                      className="w-full px-4 py-3 bg-white border-3 border-[#D4A574] text-[#4A3235] placeholder-[#9B7F5F]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-dm-sans text-[#4A3235] mb-2">
                      Available Ingredients
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addIngredientChip()}
                        placeholder="Type ingredients and press Enter"
                        className="flex-1 px-4 py-3 bg-white border-3 border-[#D4A574] text-[#4A3235] placeholder-[#9B7F5F]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] transition-all"
                      />
                      <button
                        onClick={addIngredientChip}
                        className="px-4 py-3 bg-[#8B5A3C] text-white rounded-2xl hover:bg-[#6B4423] transition-all shadow-lg"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {tkIngredients.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tkIngredients.map((ingredient, idx) => (
                        <div
                          key={idx}
                          className="ingredient-chip flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] border-2 border-[#D4A574] text-[#8B5A3C] rounded-full font-dm-sans text-sm font-semibold shadow-md"
                        >
                          {ingredient}
                          <button
                            onClick={() => removeIngredientChip(ingredient)}
                            className="hover:bg-[#D4A574]/30 rounded-full p-0.5 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={startTestKitchen}
                    disabled={!tkDishName || tkIngredients.length === 0}
                    className="w-full bg-gradient-to-br from-[#8B5A3C] to-[#6B4423] text-white py-4 px-6 rounded-2xl font-bold font-dm-sans shadow-lg hover:shadow-xl hover:from-[#6B4423] hover:to-[#5A3621] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Beaker className="w-5 h-5" />
                      Start Test Kitchen
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Active Session Header */}
                <div className="bg-[#8B5A3C] rounded-3xl shadow-2xl p-6 text-white border-3 border-[#6B4423]">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Beaker className="w-6 h-6" />
                        <span className="font-dm-sans text-sm font-medium opacity-90">Test Kitchen Active</span>
                      </div>
                      <h2 className="text-3xl font-bold font-caveat">{tkDishName}</h2>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {tkIngredients.map((ingredient, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white/25 backdrop-blur-sm rounded-full font-dm-sans text-sm border border-white/30"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={endTestKitchen}
                      className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl font-dm-sans text-sm font-medium transition-colors border border-white/30"
                    >
                      End Session
                    </button>
                  </div>
                </div>

                {/* Command Input */}
                <div className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-xl p-6 border-3 border-[#D4A574]">
                  <div className="flex gap-3">
                    <input
                      ref={commandInputRef}
                      type="text"
                      value={tkCommand}
                      onChange={(e) => setTkCommand(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && !loading && processTestKitchenCommand()}
                      placeholder='Try: "taste: needs more heat" or "status"'
                      className="flex-1 px-4 py-3 bg-white border-3 border-[#D4A574] text-[#4A3235] placeholder-[#9B7F5F]/60 rounded-2xl font-dm-sans focus:border-[#8B5A3C] transition-all"
                      disabled={loading}
                    />
                    <button
                      onClick={processTestKitchenCommand}
                      disabled={loading || !tkCommand.trim()}
                      className="px-6 py-3 bg-[#8B5A3C] text-white rounded-2xl font-semibold font-dm-sans shadow-lg hover:shadow-xl hover:bg-[#6B4423] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? '...' : 'Go'}
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => { setTkCommand('status'); setTimeout(processTestKitchenCommand, 100); }}
                      className="px-3 py-1.5 bg-white/90 hover:bg-white text-[#8B5A3C] border-2 border-[#D4A574] rounded-xl font-dm-sans text-sm font-medium transition-all shadow-md"
                      disabled={loading}
                    >
                      Status
                    </button>
                    <button
                      onClick={() => { setTkCommand('undo'); setTimeout(processTestKitchenCommand, 100); }}
                      className="px-3 py-1.5 bg-white/90 hover:bg-white text-[#8B5A3C] border-2 border-[#D4A574] rounded-xl font-dm-sans text-sm font-medium transition-all shadow-md"
                      disabled={loading}
                    >
                      Undo
                    </button>
                    <button
                      onClick={() => { setTkCommand('export summary'); setTimeout(processTestKitchenCommand, 100); }}
                      className="px-3 py-1.5 bg-white/90 hover:bg-white text-[#8B5A3C] border-2 border-[#D4A574] rounded-xl font-dm-sans text-sm font-medium transition-all shadow-md"
                      disabled={loading}
                    >
                      Export
                    </button>
                  </div>
                </div>

                {/* Response */}
                {response && (
                  <div className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF8F0] rounded-3xl shadow-2xl p-6 sm:p-8 border-3 border-[#D4A574] fade-in">
                    <div className="space-y-4">
                      {renderMarkdownResponse(response).map((part, idx) => {
                        if (part.type === 'image') {
                          return (
                            <div key={idx} className="rounded-2xl overflow-hidden shadow-lg">
                              <img
                                src={part.src}
                                alt={part.alt}
                                className="w-full h-64 object-cover"
                                onError={(e) => {
                                  const fallbacks = [
                                    'https://source.unsplash.com/600x400/?cooking,technique',
                                    'https://source.unsplash.com/600x400/?food,preparation',
                                    'https://source.unsplash.com/600x400/?kitchen,chef'
                                  ];
                                  const currentSrc = e.target.src;
                                  const currentIndex = fallbacks.findIndex(fb => currentSrc.includes(fb.split('?')[1]));

                                  if (currentIndex < fallbacks.length - 1) {
                                    e.target.src = fallbacks[currentIndex + 1];
                                  } else if (!fallbacks.includes(currentSrc)) {
                                    e.target.src = fallbacks[0];
                                  }
                                }}
                              />
                            </div>
                          );
                        } else {
                          return (
                            <div key={idx} className="font-dm-sans text-[#4A3235] whitespace-pre-wrap">
                              {part.content}
                            </div>
                          );
                        }
                      })}
                    </div>
                    <div ref={responseEndRef} />
                  </div>
                )}

                {/* Quick Info */}
                <div className="bg-white/80 border-3 border-[#D4A574] rounded-2xl p-4 shadow-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#8B5A3C] flex-shrink-0 mt-0.5" />
                    <div className="font-dm-sans text-sm text-[#4A3235]">
                      <p className="font-medium mb-1">Quick Commands:</p>
                      <p className="text-[#6B4423]">
                        <strong>taste:</strong> log feedback • <strong>adjust:</strong> record change •
                        <strong>note:</strong> add note • <strong>add:</strong> new ingredient •
                        <strong>remove:</strong> delete ingredient
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SousChef;
