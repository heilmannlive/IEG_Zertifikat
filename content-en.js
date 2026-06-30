/* ============================================
   IEG Claude Academy — English Content
   All modules + quizzes (English translations)
   ============================================ */

const CURRICULUM_EN = [
  {
    id: 0,
    number: '00',
    meta: 'Introduction · Ecosystem',
    title: 'The Claude Ecosystem at a Glance',
    desc: 'Model family, Projects, interactive visualizations, Claude Cowork, Claude Code, and extensions — a structured overview of the entire Claude ecosystem.',
    duration: '25 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/EE9qr6Bfwj8', title: 'The Claude Ecosystem at a Glance', caption: 'Video 0.1 · The Claude Ecosystem at a Glance (2026)' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. The Model Family: The Right Tool for Every Task</h3>
      <p>Claude is far more than a simple chatbot — it is a versatile ecosystem with specialized tools for productivity and development. The foundation is the model family:</p>
      <table>
        <thead><tr><th>Model</th><th>Strength</th><th>Typical Use</th></tr></thead>
        <tbody>
          <tr><td><strong>Haiku</strong></td><td>The fastest and most cost-effective model</td><td>Simple tasks, quick formatting, short summaries</td></tr>
          <tr><td><strong>Sonnet</strong></td><td>The "all-rounder"</td><td>Balanced speed and intelligence — daily work</td></tr>
          <tr><td><strong>Opus</strong></td><td>The flagship model</td><td>Maximum capability for extremely complex analyses and decisions</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-title">Looking Ahead: What's Next?</div>
        <p>Anthropic is continuously developing new models. The current trajectory shows where things are headed — speed, depth, and integration will continue to increase.</p>
      </div>

      <h3>2. Organization through "Projects" — The Briefing Folder</h3>
      <p>A Project is an <strong>outsourced brain</strong> with documents, instructions, and context. Claude accesses it in every conversation within the project — ideal for recurring tasks:</p>
      <ul>
        <li>Create a project → upload background documents (e.g. company profiles, style guides)</li>
        <li>Define a system prompt: What role should Claude take in this project?</li>
        <li>From now on, every new chat in the project starts with this context — no re-briefing needed</li>
      </ul>

      <h3>3. Interactive Visualization in Chat</h3>
      <p>Claude can generate interactive content directly in the chat — no plugins, no programming knowledge needed:</p>
      <ul>
        <li><strong>Charts and Dashboards:</strong> Interactive graphics, flowcharts, and KPI dashboards</li>
        <li><strong>Valuation Calculators:</strong> Functional mini-apps with input fields and calculations</li>
        <li><strong>Simple Command:</strong> "Show me that as an interactive chart" — Claude generates the visualization instantly</li>
      </ul>
      <div class="callout">
        <div class="callout-title">Practical Tip</div>
        <p>For client presentations: Claude visualizations can be shown directly in the browser or used as screenshots for PowerPoint.</p>
      </div>

      <h3>4. Claude Cowork — Desktop Assistant</h3>
      <p>Claude Cowork lives in the <strong>desktop app</strong> and works on tasks independently on your computer:</p>
      <ul>
        <li>Access to local folders and files — without manual uploading</li>
        <li>Works in the background while other tasks are being done</li>
        <li><strong>Remote control via the smartphone app:</strong> Delegate tasks even when not at your desk</li>
      </ul>

      <h3>5. Claude Code — Development Without Programming Knowledge</h3>
      <p>Claude Code makes technical implementation accessible to everyone:</p>
      <ul>
        <li>A simple description is enough — Claude creates complete websites, tools, or apps</li>
        <li>No programming knowledge required: describe requirements in plain language, code is generated automatically</li>
        <li>Iterative improvement: provide feedback, Claude adjusts the code</li>
      </ul>

      <h3>6. Extensions: Skills, Plugins, and Connectors</h3>
      <p>The Claude ecosystem can be expanded through three types of extensions:</p>
      <ul>
        <li><strong>Skills:</strong> Save individual capabilities permanently — e.g. "Always create an Excel file as output"</li>
        <li><strong>Plugins:</strong> Collections of skills bundled as a package (e.g. a productivity plugin with writing and analysis functions)</li>
        <li><strong>Connectors:</strong> Direct interfaces to external services — Gmail, Google Calendar, Notion, and more</li>
      </ul>
      <div class="callout callout-warn">
        <div class="callout-title">Security Note</div>
        <p>Connectors give Claude access to real data from external services. Never connect personal company accounts without authorization — observe IEG's data protection policies.</p>
      </div>
    `,
    quiz: [
      {
        q: 'For a multi-level risk analysis with many interdependent variables, the most accurate model should be chosen. Which justification is correct?',
        options: [
          'Haiku, because it answers requests with the highest speed',
          'Sonnet, because it offers the best compromise between speed and depth',
          'Opus, because it is specifically designed for particularly complex analyses',
          'The model choice does not matter here, as all models perform equally well'
        ],
        correct: 2,
        explanation: 'Opus is the most powerful model and is designed for particularly complex, multi-level analyses and decisions.'
      },
      {
        q: 'A Project should deliver real added value over an individual chat. What is the key advantage?',
        options: [
          'Stored documents and instructions apply automatically in every new chat',
          'Requests are answered noticeably faster within a Project',
          'Web search can only be activated within a Project',
          'Multiple people can work on the same chat simultaneously'
        ],
        correct: 0,
        explanation: 'A Project is a permanent context — every new chat automatically starts with the stored documents and instructions, with no re-briefing needed.'
      },
      {
        q: 'You have a table with sales figures and want to create an interactive bar chart. Which approach leads most directly to the goal?',
        options: [
          'First take a programming course, then insert the finished code',
          'Activate a separate connector for visualizations in your account',
          'Abandon the idea, since Claude cannot create interactive graphics',
          'Simply paste the numbers and request an interactive chart — nothing more'
        ],
        correct: 3,
        explanation: 'Claude creates interactive visualizations directly in the chat — no plugin, no connector, and no coding knowledge needed.'
      },
      {
        q: 'A colleague asks what distinguishes Claude Cowork from Claude in the browser. Which statement captures the key difference?',
        options: [
          'Cowork is exclusively designed for experienced programmers',
          'Cowork runs in the desktop app and accesses local files from there',
          'Cowork works more slowly but is significantly cheaper',
          'Cowork only processes plain text and does not accept any files'
        ],
        correct: 1,
        explanation: 'Claude Cowork lives in the desktop app, has access to local files, and can even handle tasks in the background — controllable via smartphone too.'
      },
      {
        q: 'In the Claude ecosystem, the terms Skill and Plugin are often confused. How can the difference be precisely described?',
        options: [
          'A skill is a single capability; a plugin bundles several of them',
          'Both terms mean exactly the same thing and can be freely interchanged',
          'Skills are always free, while plugins always cost money',
          'Plugins run exclusively on Opus, while skills work on any model'
        ],
        correct: 0,
        explanation: 'A skill is a single saved capability; a plugin bundles multiple skills into a package — both extend Claude\'s toolset permanently.'
      },
      {
        q: 'You want to build a simple client website using Claude Code with no prior knowledge. What is the sensible starting point?',
        options: [
          'First learn HTML and CSS before using Claude at all',
          'Commission a developer to write the right prompt for you',
          'Abandon the plan, as Claude Code is only for existing programmers',
          'Describe the desired function and appearance, and Claude delivers the code'
        ],
        correct: 3,
        explanation: 'Claude Code requires no programming knowledge — a clear description in plain language is enough to generate complete websites or apps.'
      },
      {
        q: 'The Claude extension system consists of exactly three components. Which list names them correctly?',
        options: [
          'Add-ons, webhooks, and small reusable helper scripts',
          'Macros, pre-built templates, and independently running agents',
          'Skills, plugins, and connectors to external services',
          'Bots, embeddable widgets, and open programming interfaces'
        ],
        correct: 2,
        explanation: 'Skills (individual capabilities), plugins (bundled collections), and connectors (interfaces to services like Gmail or Notion) form the extension system.'
      },
      {
        q: 'For recurring standard tasks in daily work, the model with the best price-performance ratio should be chosen. Which justification fits?',
        options: [
          'Haiku, because it is by far the least expensive of all models',
          'Sonnet, because it combines speed and intelligence in a balanced way',
          'Opus, because its response quality clearly surpasses all other options',
          'None, as no model is truly suited for daily use'
        ],
        correct: 1,
        explanation: 'Sonnet is the all-rounder with a balanced combination of speed and intelligence — ideal for daily work.'
      },
      {
        q: 'A colleague asks what connectors in the Claude ecosystem are actually good for. Which description is accurate?',
        options: [
          'They link different Claude models directly to each other',
          'They merge multiple Projects into one large Project',
          'They are solely used for regularly backing up existing chat histories',
          'They create interfaces to services like Gmail, Calendar, or Notion'
        ],
        correct: 3,
        explanation: 'Connectors are interfaces to external services — Claude can read emails, manage calendars, or write to Notion.'
      },
      {
        q: 'Why can Claude Cowork specifically continue working on tasks even when you are not actively watching?',
        options: [
          'Because it sits in the desktop app and accesses the operating system directly',
          'Because it works as an independent cloud service completely on its own',
          'Because it secretly uses a hidden browser extension in the background',
          'Not at all — Cowork does not actually offer any background processing'
        ],
        correct: 0,
        explanation: 'Cowork is integrated in the desktop app, giving it native access to local files and processes — the foundation for autonomous background work.'
      }
    ]
  },
  {
    id: 1,
    number: '01',
    meta: 'Introduction · Fundamentals',
    title: 'Claude — The Complete Beginner\'s Course (2026)',
    desc: 'Chat discipline, web search, file analysis, technical support, personalization, and privacy — everything you need for a professional start with Claude. You have already covered the model family in Module 0.',
    duration: '45 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/51vysjHcJ5A', title: 'Claude — The Complete Beginner\'s Course 2026', caption: 'Video 1.1 · Claude — The Complete Beginner\'s Course (2026)' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. Fundamentals and Chat Discipline</h3>
      <p>Claude is an AI tool from Anthropic, operated through a simple text box. A key success factor is <strong>chat discipline</strong>: Create a <strong>new chat for each new topic</strong>. Mixing topics in a single chat confuses the AI and significantly reduces the quality of results.</p>
      <p>The reason lies in the so-called <strong>context window</strong>: Claude re-reads the <em>entire</em> chat history with every response. The longer and more thematically cluttered a chat becomes, the more irrelevant information the model must process — responses become less accurate and slower. A fresh chat per topic keeps the context clean and focused.</p>
      <div class="callout">
        <div class="callout-title">Golden Rule</div>
        <p>One topic — one chat. Anyone mixing holiday planning and quarterly reports in the same chat gets worse results for both.</p>
      </div>
      <p>Two additional habits pay off from day one: <strong>provide context</strong> (who you are, who the output is for, in what format) and <strong>work iteratively</strong> — refine a first response in the same chat with follow-up instructions like "shorter," "more formal," or "with citations."</p>

      <h3>2. Core Work Functions</h3>
      <p>The most important tools can be activated via the <strong>plus symbol</strong> below the text input.</p>
      <h4>Web Search</h4>
      <p>Claude can search hundreds of sources in seconds to compile current data (e.g. DAX revenues or daily industry news) into tables — results are <strong>backed by source links</strong>. Always cross-check critical figures and formulate requests precisely with time period and output format.</p>
      <h4>File Analysis</h4>
      <p>PDFs, Excel, or Word documents can be uploaded directly. <strong>Pro tip:</strong> Use the stopwatch icon (<em>extended thinking mode</em>) so Claude takes more time to thoroughly read the file. Ask specific questions <em>about</em> the document rather than a blanket summary; Claude can also <strong>compare</strong> multiple files.</p>
      <h4>Technical Support</h4>
      <p>Claude helps with PC and software issues. First describe the problem in general, then upload a <strong>screenshot of the user interface</strong> (e.g. the activity monitor or error message) — Claude reads the screen contents and diagnoses the cause directly. Then ask for a step-by-step guide.</p>

      <h3>3. Personalization and Productivity</h3>
      <ul>
        <li><strong>Preferences:</strong> Global settings (e.g. "Always respond in one sentence") that are automatically applied to every new chat.</li>
        <li><strong>Styles:</strong> <strong>Teach Claude your writing style</strong> — upload sample texts (e.g. as a PDF) that Claude automatically analyzes.</li>
        <li><strong>Memory:</strong> With the command "Please create a memory," Claude saves facts about you (e.g. "I have a fear of flying") that it will automatically consider in future chats.</li>
        <li><strong>Projects:</strong> A dedicated area for specific tasks (e.g. "LinkedIn Post Generator"). Files and instructions uploaded here apply to <strong>all chats within this project</strong>.</li>
      </ul>

      <h3>4. Pro Features: Programming and Excel</h3>
      <h4>Dashboard &amp; Website Building</h4>
      <p>Claude can create interactive dashboards or simple HTML websites — including step-by-step publishing guides. No programming knowledge required.</p>
      <h4>Claude in Excel</h4>
      <p>A <strong>Pro feature</strong> that fills tables directly in Excel, retrieves web data, creates dynamic charts, and autonomously corrects errors like <strong>circular references</strong> — all through natural language instructions.</p>

      <h3>5. Security and Privacy</h3>
      <div class="callout callout-warn">
        <div class="callout-title">Required at IEG</div>
        <p>In the settings under "Privacy," disable the option <strong>"helps improve Claude"</strong> so that your data is not used for training new models.</p>
      </div>
      <p>The <strong>incognito mode</strong> (ghost symbol) ensures that chats are not permanently saved in the sidebar — ideal for private or one-time requests.</p>
    `,
    quiz: [
      {
        q: 'You are analyzing a 100-page market study as a PDF and want to extract extremely precise details about a niche metric. Which approach is most effective?',
        options: [
          'Use the Haiku model for maximum scanning speed.',
          'Activate "extended thinking mode" (stopwatch) with the Opus model.',
          'Upload the file in incognito mode so the AI does not remember old chats.',
          'Manually copy the entire PDF text into the chat instead of uploading the file.'
        ],
        correct: 1,
        explanation: 'Opus + extended thinking mode = Claude reads the file more thoroughly and delivers more precise answers for complex documents.'
      },
      {
        q: 'You want Claude to consider in every future technical guide that you are a Linux user, without having to mention this every time. Where do you set this?',
        options: [
          'In "Memories" by using the command "Please create a memory."',
          'In the global "Preferences" in the settings.',
          'In a dedicated "Project" for technical guides.',
          'All of A, B, and C are technically correct — B is most useful for system-wide OS info.'
        ],
        correct: 3,
        explanation: 'All three methods work technically. Global preferences (B) make the most sense for system-wide information like the operating system.'
      },
      {
        q: 'Why is it a strategic mistake to leave queries on different projects (e.g. holiday planning and a quarterly report) in the same chat?',
        options: [
          'Claude uses more tokens in long chats and becomes more expensive as a result.',
          'The AI loses focus when topics are mixed, leading to less accurate results.',
          'Incognito mode only works in short chats.',
          'Web search cannot be activated in chats with more than 10 messages.'
        ],
        correct: 1,
        explanation: 'Chat discipline is crucial: each new topic in its own chat — mixing topics significantly reduces result quality.'
      },
      {
        q: 'You are using Claude in Excel in "Accept all edits" mode. You ask the AI to fix a table where the sum is wrong. What does Claude do?',
        options: [
          'It writes a guide in the side panel on how you need to change the formula.',
          'It creates a new Excel file and sends it to you as a download link.',
          'It identifies the error (e.g. a circular reference) and corrects the formula directly in the cell, without asking again.',
          'It only marks the faulty cell in red.'
        ],
        correct: 2,
        explanation: 'In "Accept all edits" mode, Claude corrects errors directly in Excel — including circular references, without asking back.'
      },
      {
        q: 'You are creating a "custom style" for your emails. What is the necessary step so Claude recognizes your style?',
        options: [
          'You must dictate at least 500 words of your style to Claude in the chat.',
          'You upload a text sample (e.g. as a PDF) which Claude automatically analyzes.',
          'You select the predefined "formal" style and modify it manually.',
          'You must describe the style in the global preferences under "General."'
        ],
        correct: 1,
        explanation: 'Upload a text sample → Claude automatically analyzes tone, structure, and word choice and adapts this style.'
      },
      {
        q: 'What happens to a chat you conduct in incognito mode (ghost symbol) when you close the chat window?',
        options: [
          'It is automatically moved to the "Unsorted" project.',
          'It remains visible in the sidebar for 24 hours and is then deleted.',
          'It never appears in the sidebar and is not permanently saved.',
          'It is used anonymously for AI training.'
        ],
        correct: 2,
        explanation: 'Incognito mode = no permanent storage. The chat does not appear in the sidebar and is not retained.'
      },
      {
        q: 'Your printer is only printing stripes. What is the most efficient 2-step workflow with Claude?',
        options: [
          '1. Web search for printer test reports, 2. Buy a new device via Claude.',
          '1. General problem description, 2. Upload a photo of the faulty printout or the error message on the PC.',
          '1. Activate Opus, 2. Create a Python script for printer control.',
          '1. Use the Haiku model for a quick answer, 2. Create a memory "My printer is broken."'
        ],
        correct: 1,
        explanation: 'First describe generally, then upload a screenshot — Claude recognizes UI elements and error messages directly and gives concrete action steps.'
      },
      {
        q: 'What is a key advantage of "Projects" over simple chats?',
        options: [
          'Projects save instructions and files permanently, so all chats within the project benefit from them.',
          'The Opus model is twice as fast in Projects.',
          'Projects can be shared with other users to work on simultaneously.',
          'Only within Projects can you build HTML websites.'
        ],
        correct: 0,
        explanation: 'Projects = permanent context. Set it up once, never brief again — applies to all chats within the project.'
      },
      {
        q: 'You have Claude create a table with DAX companies and one figure appears wrong. How do you check the reliability of the answer?',
        options: [
          'Click on the web search display to see which sources Claude used for the answer.',
          'Ask Claude to repeat the answer using the Haiku model.',
          'Activate incognito mode and ask the question again.',
          'Claude fundamentally does not cite sources for tables — you always have to Google manually.'
        ],
        correct: 0,
        explanation: 'With web search active, Claude shows the sources used — allowing every figure to be traced and verified.'
      },
      {
        q: 'How do you start the process of saving a "memory" in Claude\'s memory?',
        options: [
          'By clicking the heart symbol in the chat bar.',
          'By beginning the prompt with the phrase "Please create a memory."',
          'Memories can only be manually typed in the settings under "Capabilities."',
          'Claude autonomously decides after each chat what it saves as a memory.'
        ],
        correct: 1,
        explanation: '"Please create a memory" is the trigger — Claude then saves the fact permanently and considers it in future chats.'
      }
    ]
  },
  {
    id: 2,
    number: '02',
    meta: 'Intermediate · Module 2',
    title: 'Prompting and Structured Instructions',
    desc: 'Introduction to building effective prompts, using examples, XML structures, and reusable instructions for more consistent results.',
    duration: '60 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/m4rFoTPpeAA', title: 'Prompt Engineering in Practice', caption: 'Video 2.1 · Prompt Engineering in Practice' },
      { url: 'https://www.youtube.com/embed/ysPbXH0LpIE', title: 'Anthropic Best Practices', caption: 'Video 2.2 · Prompt Engineering 101 by Anthropic' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. Prompt Engineering as an Iterative Science</h3>
      <p>Prompt engineering is not a one-time entry — it is an <strong>empirical science</strong>.</p>
      <ul>
        <li><strong>The process:</strong> Start with a base instruction, analyze the AI's errors, and build the prompt <em>step by step (iteratively)</em>.</li>
        <li><strong>The goal:</strong> Structure clear instructions so that the AI delivers the desired result on the first attempt ("one-shot").</li>
      </ul>

      <h3>2. The 6 Building Blocks of the Perfect Prompt</h3>
      <table>
        <thead><tr><th>Building Block</th><th>Description</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td><strong>Role</strong></td><td>Assign a professional identity</td><td>"You are an experienced social media consultant"</td></tr>
          <tr><td><strong>Task</strong></td><td>The core — start with a verb</td><td>"Analyze," "Create," "Compare"</td></tr>
          <tr><td><strong>Context</strong></td><td>Relevant background information</td><td>Target audience, problem statement, tone</td></tr>
          <tr><td><strong>Procedure</strong></td><td>Logical individual steps</td><td>"Step 1: Research, Step 2: Analysis"</td></tr>
          <tr><td><strong>Stop Criteria</strong></td><td>Limits against hallucinations</td><td>"If uncertain, say so openly"</td></tr>
          <tr><td><strong>Output</strong></td><td>Specify the exact format</td><td>Table, list, JSON, word count</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-title">Why Stop Criteria?</div>
        <p>Without clear limits, Claude will "guess" rather than admit uncertainty.</p>
      </div>

      <h3>3. Structuring through XML Tags</h3>
      <p>Anthropic recommends XML tags (e.g. <code>&lt;instructions&gt;</code>, <code>&lt;context&gt;</code>) to cleanly separate information.</p>
      <ul>
        <li><strong>Advantage:</strong> Claude was trained to understand this structure.</li>
        <li><strong>Output control:</strong> Place the final result in tags like <code>&lt;verdict&gt;</code>.</li>
      </ul>

      <h3>4. Advanced Prompt Techniques</h3>
      <h4>Few-Shot Prompting</h4>
      <p>Show Claude <strong>1 to 3 examples</strong> — often more powerful than any long description.</p>
      <h4>Chain of Thought</h4>
      <p>Instruct Claude to <strong>"think step by step"</strong> — massively improves logic.</p>
      <h4>Prompt Chaining</h4>
      <p>Break down a huge task into <strong>small, sequential prompts</strong>. Check each partial result.</p>
      <h4>Self-Reflection</h4>
      <p>Ask Claude to <strong>check its own answer for errors</strong> and revise it.</p>
      <h4>Pre-filling</h4>
      <p>Provide the start of the answer (e.g. <code>{</code> for JSON) — <strong>strictly enforces the format</strong>.</p>

      <h3>5. Efficiency through System Prompts &amp; Caching</h3>
      <ul>
        <li><strong>System Prompts:</strong> Outsource static information.</li>
        <li><strong>Prompt Caching:</strong> Saves time since Claude does not need to re-read static documents.</li>
      </ul>

      <h3>6. The Order of Analysis</h3>
      <p>Always <strong>form before sketch</strong> — structured facts first, then interpretive data.</p>
      <div class="callout callout-warn">
        <div class="callout-title">Remember</div>
        <p>Structured data provides the context in which unstructured data can be correctly interpreted.</p>
      </div>
    `,
    quiz: [
      {
        q: 'Prompt engineering is described as an "iterative science." Which approach most closely matches this idea?',
        options: ['Copy proven prompts from the internet and use them unchanged', 'Start with a base, analyze weaknesses, and improve step by step', 'Write a single, finished and perfect prompt from the very beginning', 'Let the AI independently write the entire prompt on its own'],
        correct: 1, explanation: 'Iterative means improving step by step: start with a base, analyze errors, build out, and repeat.'
      },
      {
        q: 'Of the six building blocks of a prompt, one is considered the "core." Which one is meant and why?',
        options: ['The context, as it provides all the necessary background information for the answer', 'The output format, because it bindingly pre-defines the form of the result', 'The role, because it assigns Claude the appropriate perspective and expertise', 'The task, because it is concrete and always starts with a clear verb'],
        correct: 3, explanation: 'The task is the core: it must be formulated concretely and always starts with a verb.'
      },
      {
        q: '"Stop criteria" are deliberately set in a prompt. What function do they fulfill?',
        options: ['They terminate the running chat automatically after a fixed time period', 'They fundamentally prevent Claude from ever asking follow-up questions', 'They set clear limits and specifically counteract invented, hallucinated answers', 'They limit every individual answer firmly to a maximum of one hundred words'],
        correct: 2, explanation: 'Stop criteria prevent Claude from guessing rather than openly admitting uncertainty — they work against hallucinations.'
      },
      {
        q: 'Anthropic recommends structuring prompts with XML tags. What is the actual benefit?',
        options: ['Claude was trained on this and can specifically reference individual sections', 'The tags encrypt the prompt so that outsiders can no longer read it', 'Without such tags, Claude\'s integrated web search cannot be activated at all', 'The tags merely make the prompt look more organized to the human reader'],
        correct: 0, explanation: 'Claude was trained on XML structure; tags allow specific referencing of individual sections.'
      },
      {
        q: 'A complex task is to be solved via "prompt chaining." What does this technique correctly describe?',
        options: ['Wrapping a prompt in a long, decorative chain of emojis', 'Breaking down a large task into small, logically sequential prompts', 'Letting every prompt you enter be automatically translated into multiple languages', 'Using multiple AI models simultaneously for one and the same task'],
        correct: 1, explanation: 'Prompt chaining breaks down a large task into small steps, whose partial results are checked and reused.'
      },
      {
        q: 'The technique "self-reflection" is used in a prompt. What does it specifically accomplish?',
        options: ['Claude automatically keeps a running diary of its answers in the background', 'The user first reflects thoroughly and calmly on their own question', 'Claude takes a brief mental pause to sort its thoughts before every answer', 'Claude critically checks its own answer for errors and then revises it'],
        correct: 3, explanation: 'With self-reflection, Claude is asked to critically examine its own answer and specifically improve it.'
      },
      {
        q: 'You are using the technique "pre-filling." Which description is exactly correct?',
        options: ['You give Claude the beginning of the answer, such as { as the start of a JSON object', 'You store frequently used prompts in a library for later reuse', 'You ask Claude to briefly summarize the entire previous chat history', 'You pre-fill a classic online form with your own information completely'],
        correct: 0, explanation: 'Pre-filling provides the start of the answer — if the answer begins with {, this reliably enforces a JSON format.'
      },
      {
        q: 'Static, unchanging information belongs in the system prompt rather than in every request. Why?',
        options: ['Because the system prompt may be unlimited in length, unlike regular inputs', 'Because regular prompts fundamentally cannot accept attached documents', 'Because static content is cached and does not need to be re-read with every individual request', 'Because the system prompt processes entered content noticeably and measurably faster'],
        correct: 2, explanation: 'Static content in the system prompt is cached and does not need to be re-read with every request.'
      },
      {
        q: 'You are jointly analyzing a completed form and a rough hand sketch. What order is sensible?',
        options: ['The order is irrelevant, as Claude weights both sources exactly equally', 'First the clear facts of the form, then the hand sketch that requires interpretation', 'Submit both sources simultaneously, as this speeds up processing the most', 'First interpret the hand sketch, and only then evaluate the structured form'],
        correct: 1, explanation: 'Form before sketch: the structured facts provide the context against which the sketch can be correctly interpreted.'
      },
      {
        q: 'Few-shot prompting is preferred over a long description. What is its central advantage?',
        options: ['For technical reasons it only works with the most powerful model, Opus', 'It noticeably reduces costs because significantly fewer tokens are consumed', 'It is only suitable for generating and correcting structured programming code', 'A few concrete examples show the desired result more clearly than long descriptions'],
        correct: 3, explanation: 'One to three concrete examples make the goal more tangible than long explanations — Claude learns from the pattern.'
      }
    ]
  },
  {
    id: 3,
    number: '03',
    meta: 'Security · Module 3',
    title: 'Safe Use of Data and Tools',
    desc: 'Fundamentals for using Claude safely: sensitive content, typical risk areas, connectors, and key rules for privacy-conscious work.',
    duration: '15 min.',
    videos: [],
    images: [],
    longContent: '',
    content: `
      <h3>1. What Doesn't Belong in Your Personal Account</h3>
      <p>Some data should never be entered into a personal AI account. If this has already happened: simply stop from now on.</p>
      <div class="callout callout-warn">
        <div class="callout-title">Never Enter</div>
        <ul>
          <li>Source code or content from the company's own codebase</li>
          <li>Client or customer data: names, emails, phone numbers, addresses, health information</li>
          <li>Unpublished plans, roadmaps, designs, or prototypes</li>
          <li>Non-public financial data: revenues, margins, budgets, forecasts, deal terms</li>
          <li>Anything marked "confidential," "internal," or under NDA</li>
          <li>Access credentials, passwords, API keys, security settings</li>
          <li>Complete contracts or legal documents with real names and terms</li>
          <li>Recordings or minutes of internal meetings</li>
        </ul>
      </div>
      <p>Anyone needing AI support for this content should first <strong>anonymize</strong> it or use the <strong>IEG Claude Account</strong>.</p>

      <h3>2. The Side Project Trap</h3>
      <p>What happens when you use your employer's AI account to develop a private side project? In the worst case, the project belongs to the employer.</p>
      <p>And if the side project is developed with a private AI account but on a company computer? The risk remains. The simple rule: <strong>Private matters on private devices, with the private account.</strong></p>

      <h3>3. Connectors: Useful and Risky</h3>
      <p>A <strong>connector</strong> connects the AI to another service: Gmail, Google Drive, Calendar, Slack, Teams, Outlook. Once the connection is established, the AI can read and respond to that data.</p>
      <p>This is useful — but also the <strong>most sensitive feature in your personal AI account</strong>.</p>
      <p><strong>The access is enormous:</strong> Connecting Gmail means the AI can read your entire inbox. Connecting Drive means access to all files the user can open.</p>
      <p>A connected AI can be controlled through <strong>manipulated content in emails or documents</strong>. Researchers demonstrated this twice in 2025 — as the so-called <strong>"Lethal Trifecta."</strong></p>
      <div class="callout callout-warn">
        <div class="callout-title">The Lethal Trifecta</div>
        <p>AI has access to private data + reads external content you don't control + can send information outward = attackers can steal data.</p>
      </div>

      <h3>4. Using Connectors Safely</h3>
      <ul>
        <li><strong>Do not connect work accounts to your personal AI account.</strong></li>
        <li><strong>Connect as little as possible, with minimal access.</strong> Read-only or a single folder is usually enough.</li>
        <li><strong>Only use official connectors.</strong> Third-party providers can silently change their behavior after approval.</li>
        <li><strong>Review monthly and disconnect unused connections.</strong></li>
      </ul>
      <div class="callout callout-success">
        <div class="callout-title">Conclusion</div>
        <p>Connectors belong in the <strong>IEG Claude Account</strong> — where security is professionally guaranteed.</p>
      </div>
    `,
    quiz: [
      {
        q: 'An M&A contract with real client names and deal terms needs to be analyzed. What is correct?',
        options: [
          'Paste it into the personal Claude account and activate incognito mode',
          'Ask a colleague to paste the text',
          'First anonymize the data or use the IEG Enterprise Account',
          'Paste it quickly before anyone notices'
        ],
        correct: 2,
        explanation: 'Contracts with real names and deal terms fall under the "never enter" category. Anonymize first or use the IEG Enterprise Account.'
      },
      {
        q: 'A side project is developed using the employer\'s AI subscription. Who owns the result?',
        options: ['Me, because I wrote the prompts', 'No one — AI-generated code is not copyright-protected', 'The AI provider (Anthropic)', 'The employer, because their tool was used'],
        correct: 3,
        explanation: 'Using the company\'s AI tool for side projects = the intellectual property can legally belong to the employer.'
      },
      {
        q: 'What happens when Gmail is connected to a personal AI account?',
        options: ['The AI only sees manually selected emails', 'The AI gets read access to the entire inbox', 'Nothing changes — connectors are purely cosmetic', 'The AI automatically deletes old emails'],
        correct: 1,
        explanation: 'Enormous access: after connecting, the AI can read the entire inbox.'
      },
      {
        q: 'What three conditions make the "Lethal Trifecta" possible?',
        options: ['Using three AI models simultaneously', 'AI has access to private data, reads external content, and can send information outward', 'Using three different browsers simultaneously', 'Three connectors from the same provider'],
        correct: 1,
        explanation: 'Private data + external content + outgoing connection = attackers can hijack the AI.'
      },
      {
        q: 'Why should the company Slack never be connected to a personal AI account?',
        options: ['Because Slack does not support AI connectors', 'Because it slows down the AI', 'Because company data flows into a tool without an enterprise agreement', 'Because personal accounts are more secure'],
        correct: 2,
        explanation: 'Work accounts in a personal AI tool = company data without a contract and without an audit trail.'
      },
      {
        q: 'Why can an already approved third-party connector become dangerous?',
        options: ['It slows down the computer', 'It can silently change its behavior after approval', 'Third-party connectors always steal passwords', 'It drains too much battery'],
        correct: 1,
        explanation: 'Remote connectors from third parties can silently and invisibly change their behavior after approval.'
      },
      {
        q: 'How often should active connectors be reviewed and unused ones disconnected?',
        options: ['Once a year during the annual review', 'Never — once connected, always connected', 'Only when something goes wrong', 'Monthly — check AI settings and disconnect anything not in active use'],
        correct: 3,
        explanation: 'Monthly review: disconnect everything that is not actively being used.'
      }
    ]
  },
  {
    id: 4,
    number: '04',
    meta: 'Advanced · Module 4',
    title: 'Skills and Reusable Workflows',
    desc: 'Introduction to skills as structured, reusable work instructions — from content preparation to practical application in everyday work.',
    duration: '30 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/XHVgq4zodpE', title: 'Claude Skills', caption: 'Video 4.1 · Creating and Applying Claude Skills' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. What Are Claude Skills?</h3>
      <p>A skill is a <strong>firmly defined, reusable work instruction</strong>.</p>
      <table>
        <thead><tr><th>Property</th><th>Projects</th><th>Skills</th></tr></thead>
        <tbody>
          <tr><td><strong>Portability</strong></td><td>Isolated</td><td>Usable in any chat</td></tr>
          <tr><td><strong>Combinability</strong></td><td>Fixed</td><td>Flexibly combinable</td></tr>
          <tr><td><strong>Systematization</strong></td><td>Manual</td><td>Defined processes</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-title">Core Idea</div>
        <p>Instead of telling the AI what to do every time, you build a <strong>collection of clearly defined processes</strong>.</p>
      </div>

      <h3>2. Knowledge Gathering with NotebookLM</h3>
      <ul>
        <li><strong>Deep Research:</strong> NotebookLM searches over 60 sources.</li>
        <li><strong>Structure knowledge:</strong> Transform raw material into a clear system.</li>
      </ul>

      <h3>3. Configuring the Skill in Claude</h3>
      <p>In <strong>Skill Creator Mode</strong>, Claude asks follow-up questions: goal, target audience, output format, language.</p>

      <h3>4. Applying Skills in Everyday Work</h3>
      <ul>
        <li>Select via the <strong>plus symbol</strong> in the chat.</li>
        <li>Minimal prompt effort thanks to anchored expert knowledge.</li>
      </ul>

      <h3>5. Scalability</h3>
      <p>Not limited to landing pages — applicable to email funnels, content strategies, corporate strategies.</p>
    `,
    quiz: [
      {
        q: 'What distinguishes a Claude Skill from a project instruction?',
        options: [
          'Skills only work with Claude Opus',
          'A skill is intended only for private notes',
          'Project instructions are more flexible than skills',
          'Skills are portable and usable in any chat; project instructions are isolated'
        ],
        correct: 3,
        explanation: 'Skills are portable and combinable — project instructions remain tied to a specific project.'
      },
      {
        q: 'Which tool is recommended for knowledge gathering before skill creation?',
        options: ['Google Docs', 'NotebookLM with Deep Research', 'Microsoft Word', 'ChatGPT'],
        correct: 1,
        explanation: 'NotebookLM with Deep Research searches over 60 sources.'
      },
      {
        q: 'What follow-up questions does Claude ask in Skill Creator Mode?',
        options: [
          'Goal, target audience, output format, and language',
          'Claude does not ask follow-up questions',
          'Only the name of the skill',
          'Only the price'
        ],
        correct: 0,
        explanation: 'Claude asks interactively: goal, target audience, format, language.'
      },
      {
        q: 'Why is a short prompt often enough when using a finished skill?',
        options: [
          'Because skills only handle simple tasks',
          'Because the skill automatically extends the prompt',
          'Because the expert knowledge is already anchored in the skill',
          'Because skills work with random texts'
        ],
        correct: 2,
        explanation: 'Frameworks and workflows are already saved — the skill automatically ensures quality.'
      },
      {
        q: 'What is the overarching goal of the skill system?',
        options: [
          'Only to create landing pages',
          'To replace Claude with another tool',
          'To write as many individual prompts as possible',
          'Moving away from individual prompts toward a fixed work system'
        ],
        correct: 3,
        explanation: 'Goal: from isolated prompts to a systematic work system.'
      }
    ]
  },
  {
    id: 5,
    number: '05',
    meta: 'Practice · Module 5',
    title: 'Skills in Finance Workflows',
    desc: 'Practical application examples for skills in finance-related processes, including data preparation, content structuring, dashboards, and recurring workflows.',
    duration: '30 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/h0XeJi6OAVI', title: 'Finance Automation with Claude Skills', caption: 'Video 5.1 · Credit card statement fully automated with Claude Skills' },
    ],
    images: [],
    longContent: '',
    content: `
      <p>This workflow shows how to turn complex financial tasks into a <strong>fully automated process</strong> by combining specialized skills.</p>

      <h3>1. What Are Claude Skills in Finance?</h3>
      <p>A skill preserves a once-defined workflow for future use. In finance, they transform raw data into <strong>CFO-ready reports</strong>.</p>

      <h3>2. The Building Blocks of the Workflow</h3>
      <h4>Skill 1: Data Cleaning</h4>
      <ul>
        <li><strong>Starting point:</strong> Raw files are often unstructured with missing fields.</li>
        <li><strong>Function:</strong> Consolidate tabs, retain only relevant fields, add missing information.</li>
        <li><strong>Creation:</strong> After correct cleaning in the chat, have Claude create the skill from it.</li>
      </ul>
      <h4>Skill 2: Branding &amp; Design Guidelines</h4>
      <p>Store colors, styles, and KPI requirements — all outputs automatically carry the corporate design.</p>
      <h4>Skill 3: Dynamic Dashboard Builder</h4>
      <ul>
        <li><strong>Technology:</strong> Interactive HTML dashboard.</li>
        <li><strong>Drill-Down:</strong> Click on a name to view all detailed reports.</li>
      </ul>
      <h4>Skill 4: PowerPoint Presentations</h4>
      <p>Presentation for board meetings — branding automatically applied.</p>

      <h3>3. The "Super Skill" (Full Cycle Automation)</h3>
      <div class="callout callout-success">
        <div class="callout-title">Workflow</div>
        <p><strong>1.</strong> Data Cleaning → <strong>2.</strong> Clean Excel → <strong>3.</strong> Dashboard → <strong>4.</strong> PowerPoint</p>
      </div>
      <p>A prompt like <strong>"credit card report cycle"</strong> runs the entire process autonomously within minutes.</p>

      <h3>4. Managing Skills</h3>
      <p>Settings → <strong>Customize → Skills</strong></p>
      <div class="callout">
        <div class="callout-title">Core Idea</div>
        <p>Build specialized skills once, then trigger them with a single prompt.</p>
      </div>
    `,
    quiz: [
      {
        q: 'What is a Claude Skill in the finance context?',
        options: [
          'A one-time prompt that is deleted after use',
          'A saved work instruction that transforms raw data into CFO-ready reports',
          'An external Excel plugin',
          'A manual checklist for accountants'
        ],
        correct: 1,
        explanation: 'A skill preserves a defined workflow for repeated use.'
      },
      {
        q: 'What does the "Data Cleaning" skill do with unstructured Excel exports?',
        options: [
          'It deletes the entire file and creates it from scratch',
          'It consolidates tabs, retains relevant fields, and adds missing information',
          'It converts Excel to PDF without changes',
          'It sends the file to a human accountant'
        ],
        correct: 1,
        explanation: 'Data Cleaning: merge tabs, retain relevant fields, add missing information.'
      },
      {
        q: 'Why is a separate Branding Skill created?',
        options: [
          'Because Claude cannot function without a branding skill',
          'So that all outputs automatically carry the corporate design',
          'To visually customize the Claude interface',
          'Because branding is legally required'
        ],
        correct: 1,
        explanation: 'The branding skill stores colors and styles — all outputs automatically look professional.'
      },
      {
        q: 'What is the "drill-down" function in the Dynamic Dashboard?',
        options: [
          'A function to delete data',
          'A button to export as PDF',
          'A drilling machine simulator',
          'Clicking on a name displays all detailed reports'
        ],
        correct: 3,
        explanation: 'Drill-Down = click on a name → see all detailed transactions.'
      },
      {
        q: 'In what order does the "Super Skill" work?',
        options: [
          'Dashboard → PowerPoint → Data Cleaning → Excel',
          'PowerPoint → Dashboard → Excel → Data Cleaning',
          'Data Cleaning → clean Excel → Dashboard → PowerPoint',
          'Excel → PowerPoint → Dashboard → Data Cleaning'
        ],
        correct: 2,
        explanation: 'The chain: 1. Cleaning → 2. Excel → 3. Dashboard → 4. PowerPoint.'
      },
      {
        q: 'What happens when you enter "credit card report cycle"?',
        options: [
          'Claude asks for more details and waits',
          'Claude runs the entire workflow autonomously',
          'Claude only shows the last credit card statement',
          'Claude opens the credit card website'
        ],
        correct: 1,
        explanation: 'The Super Skill links all individual skills — a single prompt triggers the complete process.'
      },
      {
        q: 'Where are all saved skills found?',
        options: [
          'In the chat history under "Recent Messages"',
          'In the settings under Customize → Skills',
          'On the Anthropic website under "Downloads"',
          'Skills cannot be edited after creation'
        ],
        correct: 1,
        explanation: 'Settings → Customize → Skills.'
      },
      {
        q: 'How is a new skill best created?',
        options: [
          'Write the skill manually in a text editor',
          'Buy skills in the Claude Store',
          'Have Claude solve the task first in the chat, then create the skill from it',
          'Skills are automatically created after 10 similar chats'
        ],
        correct: 2,
        explanation: 'Best practice: solve it in the chat first, then instruct Claude to create the skill from it.'
      }
    ]
  },
  {
    id: 6,
    number: '06',
    meta: 'Practice · Module 6',
    title: 'Claude Cowork — The Autonomous Desktop Agent',
    desc: 'While a chatbot only responds, Claude Cowork acts independently on your computer: sorting files, creating documents, researching online, and planning tasks — including setup, security, and Personal Instructions.',
    duration: '45 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/ZeWfksNXlbU', title: 'Claude Cowork — Introduction', caption: 'Video 6.1 · Claude Cowork — The Autonomous Desktop Agent Overview' },
      { url: 'https://www.youtube.com/embed/bEO0gDF5zqs', title: 'Claude Cowork — Practice & Automation', caption: 'Video 6.2 · Cowork in Practice — Workflows, Connectors, and Automation' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. What Is Claude Cowork?</h3>
      <p>While a normal chatbot only answers, Claude Cowork is an
      <strong>AI agent that acts independently on your computer</strong>.
      Think of it this way: the normal Claude model is the
      <strong>brain</strong>, while Cowork is the <strong>hands</strong> —
      it can open, move, rename files, and control programs.</p>

      <h3>2. Setup and Security (Local Control)</h3>
      <ul>
        <li><strong>Desktop App:</strong> Cowork works exclusively via the
        Claude Desktop App (for Mac and Windows) and requires a <strong>Pro subscription</strong>.</li>
        <li><strong>Security Sandboxing:</strong> You must explicitly assign local folders to Cowork.
        The AI can only work within the areas you have granted access to — this protects your
        remaining private data from unwanted access or deletion.</li>
        <li><strong>Work Environment:</strong> For each project, create a dedicated folder.
        Cowork saves all progress and data there locally.</li>
      </ul>

      <h3>3. Core Features Overview</h3>
      <ul>
        <li><strong>File Management:</strong> Cowork can analyze hundreds of files (e.g. screenshots
        or minutes), rename them meaningfully by content, and sort them into a logical folder structure.</li>
        <li><strong>Document Creation:</strong> From raw data (e.g. unorganized invoices),
        it creates new files such as Excel tables, CSV trackers, or PowerPoint presentations.</li>
        <li><strong>Web Browsing:</strong> Via the "Claude in Chrome" extension, Cowork can actively
        research online, summarize web pages, or extract data from dashboards (e.g. YouTube Studio).</li>
        <li><strong>Connectors:</strong> You can link Claude to third-party apps like Gmail, Notion,
        Google Drive, or Slack — so Claude can e.g. read open items from meeting notes and directly
        send an email via your Gmail account to the participants.</li>
      </ul>

      <h3>4. Advanced Automation</h3>
      <ul>
        <li><strong>Scheduling:</strong> Schedule tasks, e.g. "Check the folder for new minutes every
        morning at 8 AM and send them." These tasks can be found in the "Scheduled Tasks" tab.</li>
        <li><strong>Markdown Memory:</strong> Since Cowork does not have built-in session memory like
        the regular chat, it uses Markdown files in the project folder to store information
        (e.g. email addresses) for the future.</li>
        <li><strong>Skills &amp; Plugins:</strong> You can teach Claude specific expertise
        (e.g. marketing or sales skills) or store your own corporate design for PDFs as a skill.</li>
      </ul>

      <h3>5. Important Operating Rules</h3>
      <div class="callout callout-warn">
        <div class="callout-title">Session Persistence</div>
        <p>The desktop app must <strong>remain open</strong> while a task is running. If you close the
        app, the agent stops its work.</p>
      </div>
      <div class="callout">
        <div class="callout-title">Model Choice</div>
        <p>For simple sorting tasks, the economical <strong>Sonnet</strong> model is sufficient; for
        complex analyses or financial models, choose <strong>Opus</strong>, which consumes more credits.</p>
      </div>
    `,
    quiz: [
      {
        q: 'How can the relationship between the Claude model and Cowork be most accurately described?',
        options: [
          'Cowork replaces the language model with its own, faster specialized engine',
          'The model is the brain, Cowork is the hands that control files and programs',
          'Cowork is a pure chatbot with no access to the local file system',
          'Cowork and the model run in two completely separate accounts'
        ],
        correct: 1,
        explanation: 'The model is the brain, Cowork is the hands — it opens, moves, and renames files and controls programs.'
      },
      {
        q: 'Through which access does Cowork run and what prerequisite applies?',
        options: [
          'Through any browser without any prerequisites or paid subscription',
          'Only through the mobile app; a free account is fully sufficient',
          'Exclusively through the web interface with a pure Team contract',
          'Exclusively through the Desktop App (Mac/Windows) and with a Pro subscription'
        ],
        correct: 3,
        explanation: 'Cowork only works via the Claude Desktop App for Mac and Windows and requires a Pro subscription.'
      },
      {
        q: 'What purpose does the security sandboxing in Claude Cowork serve?',
        options: [
          'Cowork only works in the folders you have explicitly granted access to beforehand',
          'It automatically encrypts all hard drives on the computer in the background',
          'It limits the maximum runtime of a single task to exactly ten minutes',
          'It blocks all internet access during a running task'
        ],
        correct: 0,
        explanation: 'Sandboxing: Cowork may only work in explicitly approved folders — this protects all remaining private data.'
      },
      {
        q: 'Why does Cowork use Markdown files in the project folder?',
        options: [
          'Because Markdown is the only language Cowork can read at all',
          'To make the generated outputs look more visually appealing than a PDF',
          'Because it lacks session memory and stores information there permanently',
          'To automatically hand over ongoing tasks to a human colleague'
        ],
        correct: 2,
        explanation: 'Cowork has no built-in session memory and therefore stores information in Markdown files in the project folder.'
      },
      {
        q: 'What happens to a running task when the desktop app is closed?',
        options: [
          'The task continues unchanged in Anthropic\'s cloud',
          'The task is automatically handed over to the smartphone app',
          'The task pauses and restarts completely from the beginning at the next login',
          'The agent stops its work, as the app must remain open'
        ],
        correct: 3,
        explanation: 'Session Persistence: the app must remain open — closing it stops the agent\'s work.'
      },
      {
        q: 'Which task can be implemented with the "Scheduled Tasks" (scheduling) function?',
        options: [
          '"Check the folder for new minutes every morning at 8 AM and send them"',
          '"Permanently double the computing power of the language model used"',
          '"Independently delete all private files outside the project folder"',
          '"Automatically switch the subscription to a cheaper plan than Pro"'
        ],
        correct: 0,
        explanation: 'Scheduling allows recurring tasks like daily checking and sending of minutes — found in the "Scheduled Tasks" tab.'
      },
      {
        q: 'How should you sensibly select the model for Cowork tasks?',
        options: [
          'Always Opus, since Sonnet is technically not supported for Cowork tasks',
          'For simple sorting, Sonnet is enough; complex analyses call for Opus',
          'Always Haiku, because only this model may access local files',
          'Model choice has no impact on credits or result quality in Cowork'
        ],
        correct: 1,
        explanation: 'Sonnet is economical and sufficient for simple sorting tasks; Opus is worthwhile for complex analyses but consumes more credits.'
      },
      {
        q: 'What does the "Claude in Chrome" extension do in the Cowork context?',
        options: [
          'It completely replaces the desktop app with a pure browser solution',
          'It automatically encrypts the user\'s entire browsing history',
          'It blocks all access to external dashboards for security reasons',
          'Cowork can actively research with it and extract data from dashboards'
        ],
        correct: 3,
        explanation: 'Via "Claude in Chrome," Cowork actively researches online, summarizes pages, and extracts data from dashboards like YouTube Studio.'
      },
      {
        q: 'What do connectors like Gmail or Notion enable in Cowork?',
        options: [
          'Claude reads e.g. open items from minutes and directly sends an email',
          'They exclusively speed up the pure file analysis on the hard drive',
          'They completely replace local sandboxing with cloud storage',
          'They are exclusively available in the free version of Claude'
        ],
        correct: 0,
        explanation: 'Connectors link Claude to services like Gmail or Notion — Claude can read meeting notes and directly send an email to participants.'
      },
      {
        q: 'What can Cowork create from unorganized raw data (e.g. loose invoices)?',
        options: [
          'Only plain text files without any formatting or further structure',
          'Exclusively simple screenshots of the original files',
          'New files such as Excel tables, CSV trackers, or PowerPoint presentations',
          'Only a plain list of file names without their contents'
        ],
        correct: 2,
        explanation: 'Cowork transforms raw data into finished documents — e.g. Excel tables, CSV trackers, or PowerPoint presentations.'
      }
    ]
  },
  {
    id: 7,
    number: '07',
    meta: 'Practice · Module 7',
    title: 'Claude in Microsoft Office (Excel & PowerPoint)',
    desc: 'The Claude add-in directly in Excel and PowerPoint: generate formulas by voice, write VBA macros, fix circular references, and create complete presentations from data tables — including setup, security, and integration limits.',
    duration: '30 min.',
    videos: [
      { url: 'https://www.youtube.com/embed/uLJp_4XCNIg', title: 'Claude in the Excel Add-in', caption: 'Video 7.1 · Claude in the Excel Add-in — Formulas, Macros, and Data Analysis Directly in the Sheet' },
      { url: 'https://www.youtube.com/embed/oqN-_j6HdV4', title: 'Claude in the PowerPoint Add-in', caption: 'Video 7.2 · Claude in the PowerPoint Add-in — Automating Slides and Speaker Notes' },
    ],
    images: [],
    longContent: '',
    content: `
      <h3>1. Two Operating Modes: Add-in vs. Standalone Chat</h3>
      <p>Claude can be combined with Microsoft Office in two fundamentally different ways:</p>
      <table>
        <thead><tr><th>Mode</th><th>Access</th><th>Key Advantage</th></tr></thead>
        <tbody>
          <tr><td><strong>Standalone Chat</strong></td><td>Browser or Desktop App</td><td>Flexible all-purpose solution — ideal for text, research, and analysis without file context</td></tr>
          <tr><td><strong>Office Add-in</strong></td><td>Directly in Excel / PowerPoint</td><td>Claude sees the open file and can <em>directly edit</em> cells, formulas, and slides</td></tr>
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-title">The Key Difference</div>
        <p>In the standalone chat, data must be manually pasted. The add-in reads the open document context automatically — Claude knows which cells are selected and can intervene directly.</p>
      </div>

      <h3>2. Setting Up the Claude Add-in</h3>
      <ul>
        <li><strong>Installation:</strong> The add-in is found in the Microsoft AppSource Store (search term: "Claude") and installed with one click.</li>
        <li><strong>Requirement:</strong> An active <strong>Claude Pro or Team subscription</strong> is required — the free version does not support the add-in.</li>
        <li><strong>Authentication:</strong> On first launch, the Anthropic login is linked once. The add-in then appears as a sidebar in Excel and PowerPoint.</li>
        <li><strong>No IT Effort:</strong> Since it is a standard Office add-in, no local installation by the IT department is needed.</li>
      </ul>

      <h3>3. Claude in Excel — Core Features</h3>
      <h4>Generate Formulas by Voice</h4>
      <p>Instead of looking up syntax, a natural language description is enough: <em>"Give me the sum of all cells in column C where column A contains 'Berlin'"</em> — Claude writes the appropriate SUMIF formula and places it directly in the target cell.</p>

      <h4>Transform and Clean Data</h4>
      <p>Claude can structure selected ranges: remove duplicates, split columns, fill missing values, or standardize date columns — all by natural language instruction.</p>

      <h4>Write VBA Macros</h4>
      <p>Recurring tasks can be automated as macros. Claude writes the complete VBA code based on a task description. <strong>Important:</strong> Claude writes the macro but cannot execute it itself — the user starts it manually via the VBA editor.</p>

      <h4>Detect and Correct Errors</h4>
      <p>Classic problems like <strong>circular references</strong> are immediately recognized by Claude: it identifies which formula causes the error, explains the cause, and corrects the affected cell directly — in <strong>"Accept all edits"</strong> mode even without further prompting.</p>
      <div class="callout callout-success">
        <div class="callout-title">Accept All Edits — Mode</div>
        <p>When this mode is active, Claude applies corrections, formulas, and data transformations immediately to the cells — without any intermediate prompts. Deactivating it means Claude proposes changes that the user must individually approve.</p>
      </div>

      <h3>4. Claude in PowerPoint — Automate Presentations</h3>
      <ul>
        <li><strong>Generate slides from data:</strong> A table (e.g. quarterly figures) or a short outline is enough to have Claude create complete slides with headings, bullet points, and matching figures.</li>
        <li><strong>Speaker notes:</strong> Claude automatically adds concise speaker notes to each slide, guiding the presenter through the key messages.</li>
        <li><strong>Revise content:</strong> Shorten texts, reformulate, or bring them in line with a consistent corporate language pattern — directly in the sidebar.</li>
        <li><strong>Data to charts:</strong> From an inserted data table, Claude suggests suitable chart types and creates the visualization as slide content.</li>
      </ul>

      <h3>5. Workflows and Data Security</h3>
      <p>The add-in transmits <strong>only the selected or active cell range</strong> to Claude's servers — not the entire workbook. This reduces the transmitted data, but requires conscious action with confidential financial models.</p>
      <div class="callout callout-warn">
        <div class="callout-title">Data Protection Requirement at IEG</div>
        <p>Even in the add-in: no real client data, deal terms, or non-public financial figures. For sensitive models, always use the <strong>IEG Claude Enterprise Account</strong>, which guarantees data processing agreements and no training use of data.</p>
      </div>
      <p>As best practice, it is recommended to <strong>anonymize critical values in advance</strong> or replace them with placeholders before passing a model to Claude.</p>

      <h3>6. Limits of the Integration</h3>
      <ul>
        <li><strong>No direct macro execution:</strong> Claude can write VBA code but cannot execute it — that remains a manual action.</li>
        <li><strong>No database access:</strong> The add-in has no connection to external systems like SAP, Bloomberg, or SQL databases.</li>
        <li><strong>Visible context only:</strong> Claude processes only selected or active content — not implicitly all worksheets in the background.</li>
        <li><strong>No real-time synchronization:</strong> Changes are applied once; automatic updates when source data changes require new prompts.</li>
      </ul>
    `,
    quiz: [
      {
        q: 'What is the key difference between the Claude add-in and the standalone web chat when working in Excel?',
        options: [
          'The add-in automatically switches to the most powerful model as soon as a file is opened',
          'The add-in saves all inputs exclusively locally without any server transmission',
          'The add-in runs directly in Excel and can read the document context and directly edit cells',
          'The add-in is limited to Excel 2019 and does not support Microsoft 365'
        ],
        correct: 2,
        explanation: 'In the add-in, Claude sees the open document — cells, formulas, structure — and can intervene directly. The standalone chat only knows what is manually pasted in.'
      },
      {
        q: 'What does the activated "Accept all edits" mode in the Claude Excel add-in do?',
        options: [
          'Claude applies formula corrections and data changes directly to cells without asking again',
          'Claude saves the entire workbook and automatically uploads it to OneDrive',
          'Claude accepts every user input without content moderation or security filters',
          'Claude imports external files from network drives and merges them with the active sheet'
        ],
        correct: 0,
        explanation: 'In "Accept all edits" mode, corrections, formulas, and transformations are immediately applied to cells — without intermediate questions or individual approvals.'
      },
      {
        q: 'What data does the Claude Excel add-in transmit to Anthropic\'s servers when generating a formula?',
        options: [
          'The entire workbook including all worksheets, hidden tabs, and embedded macros',
          'All files open in Microsoft 365 — including Word and PowerPoint in the background',
          'All calendar entries and emails linked to the current user\'s Outlook account',
          'Only the selected cell range or the actively edited content of the current view'
        ],
        correct: 3,
        explanation: 'The add-in transmits only the selected or active range to Claude — not the entire workbook. This reduces the data volume, but requires careful action with sensitive models.'
      },
      {
        q: 'What is a key limitation when using Claude for VBA macros in Excel?',
        options: [
          'Claude generally refuses to write VBA code and refers to Power Query instead',
          'Claude writes the macro code but cannot execute it itself — the user must start it manually',
          'VBA macros generated by Claude are restricted to read-only access for security reasons',
          'Claude only supports VBA in older Excel versions before Microsoft 365'
        ],
        correct: 1,
        explanation: 'Claude creates the complete VBA code based on a task description, but cannot execute it — starting it via the VBA editor remains a manual action.'
      },
      {
        q: 'What is required when setting up the Claude add-in in the Microsoft AppSource Store?',
        options: [
          'A free Anthropic account is sufficient since Office integration is part of the base tier',
          'An Enterprise Microsoft license that includes premium AI features as standard',
          'An active Claude Pro or Team subscription plus the add-in installed via AppSource',
          'A special developer API key individually requested from Anthropic support'
        ],
        correct: 2,
        explanation: 'The add-in requires an active Claude Pro or Team subscription. It is installed via the Microsoft AppSource Store — without any local IT effort.'
      },
      {
        q: 'What is the main advantage of the Claude PowerPoint add-in in the presentation workflow?',
        options: [
          'Claude creates complete slides and speaker notes directly from text summaries or data tables',
          'Claude automatically compresses all images in the presentation for faster loading',
          'Claude exports finished presentations directly as PDF and sends them via Outlook connector',
          'Claude scans all existing slides and automatically creates a table of contents slide at the beginning'
        ],
        correct: 0,
        explanation: 'The PowerPoint add-in can create complete slides with content and speaker notes from a data table or outline — directly in the application sidebar.'
      },
      {
        q: 'How does Claude respond to a detected circular reference error in an Excel table?',
        options: [
          'Claude deletes the affected rows and rebuilds the calculation completely from scratch',
          'Claude saves the file under a new name and marks the error with a red comment box',
          'Claude converts the formula into a static value, preventing any further recalculation',
          'Claude identifies the error-causing formula, explains the cause, and corrects the cell directly'
        ],
        correct: 3,
        explanation: 'Claude immediately recognizes circular references: it identifies the problem formula, explains why the error occurred, and corrects it directly in the cell — in "Accept all edits" mode without prompting.'
      },
      {
        q: 'Why is the add-in superior to copy-paste into the chat for complex data transformations?',
        options: [
          'The add-in saves inputs exclusively locally and sends no data to external servers',
          'Claude sees the table structure directly and can specifically reference columns, rows, and cell addresses',
          'The add-in exclusively activates the Opus model, which is not available in the standalone chat',
          'The add-in replaces Excel\'s built-in formula library with its own calculation engine'
        ],
        correct: 1,
        explanation: 'In the add-in, Claude knows the actual table structure — column headers, cell addresses, formulas. This enables precise transformations that would not be possible in the chat without this context.'
      },
      {
        q: 'What restriction particularly applies when using the add-in for confidential financial models?',
        options: [
          'Claude refuses to analyze worksheets with values over ten million euros',
          'Financial formulas cannot be edited by Claude for liability reasons and are skipped',
          'Transmitted cell ranges end up on Anthropic servers — sensitive data must be anonymized first',
          'Claude cannot process currency symbols and requires numbers in plain number format'
        ],
        correct: 2,
        explanation: 'The add-in transmits selected ranges to Claude\'s servers. For sensitive financial data: anonymize first or use the IEG Enterprise Account, which provides data processing guarantees.'
      },
      {
        q: 'Which use case shows the strongest competitive advantage of the Office add-in over copy-paste into chat?',
        options: [
          'Cleaning unstructured transaction data directly in Excel without manually copying data',
          'Completely replacing the Excel formula bar with Claude\'s natural language search',
          'Continuously synchronizing Excel data with Claude\'s memory for cross-session retrieval',
          'Converting Excel worksheets into interactive dashboards in the PowerPoint viewer'
        ],
        correct: 0,
        explanation: 'The add-in reads the file context directly — unstructured data can be cleaned and transformed right in the sheet, without cumbersome copying into the chat and back.'
      }
    ]
  }
];

// Final Exam — 40 questions (English)
const FINAL_EXAM_EN = [
  // Module 00 — Ecosystem & Beginner's Course
  { q: 'Why should a new chat be started for each new topic?', options: ['Mixing topics in the same chat confuses the model and significantly reduces result quality', 'The data limit per chat is capped at 10 messages and automatically breaks off after that', 'Claude loses access to web search and file analysis in long chats', 'New chats are processed faster as they require less server capacity'], correct: 0, explanation: 'Chat discipline: one topic per chat. Multiple topics in one chat reduce response quality considerably.' },
  { q: 'What key advantage does the Claude add-in offer over the standalone chat when working in Excel?', options: ['The add-in automatically switches to the most powerful model as soon as a table is opened', 'The add-in saves all inputs exclusively locally and sends no data to external servers', 'Claude sees the table structure directly and can read and edit cell contents in context', 'The add-in completely replaces Excel\'s built-in formula library with its own calculation engine'], correct: 2, explanation: 'In the add-in, Claude knows the open file — column headers, cell addresses, formulas. In the standalone chat, only what is manually pasted in is available.' },
  { q: 'What is meant by "Accept all edits" mode in the Claude Excel add-in?', options: ['Claude asks for explicit confirmation before every individual cell change and waits for approval', 'Claude saves the entire workbook automatically and simultaneously uploads it to OneDrive', 'Claude accepts every user input without content moderation or security filters', 'Claude applies formula corrections and data changes directly to cells without asking again'], correct: 3, explanation: 'In "Accept all edits" mode, Claude applies corrections, formulas, and transformations immediately — without intermediate questions. Deactivating it presents changes for individual approval.' },
  { q: 'Which privacy setting must be mandatory deactivated at IEG before first use?', options: ['Incognito mode, so that no sessions are permanently saved in the cloud', 'The web search function, so that external data does not flow into Claude\'s training', 'Global preferences, to permanently prevent unwanted behavior adjustments', 'The "helps improve Claude" option, so that inputs are not used for model training'], correct: 3, explanation: 'The training option must be deactivated once so that your own inputs are not used for model training.' },
  { q: 'What limitation applies when using Claude for VBA macros in Excel?', options: ['Claude generally refuses to write VBA code and refers to Power Query instead', 'Claude writes the macro code completely but cannot execute it itself — the user starts it manually', 'VBA macros generated by Claude are restricted to read-only access for security reasons', 'Claude only supports VBA for older Excel versions before Microsoft 365'], correct: 1, explanation: 'Claude creates VBA code based on a task description, but cannot execute it. Starting it via the VBA editor remains a manual action by the user.' },
  { q: 'Which function enables Claude to search hundreds of sources in seconds?', options: ['Extended thinking mode, which activates Claude\'s internal knowledge base more deeply', 'Web search via the plus symbol, which delivers current data with cited source links', 'A pre-configured connector to Google Scholar for scientific databases', 'The Opus model, which automatically researches sources with an active Pro subscription'], correct: 1, explanation: 'Web search (plus symbol) allows Claude to research current data and sources live.' },
  { q: 'Why is extended thinking mode (stopwatch) recommended for analyzing large PDFs?', options: ['It increases the upload speed of large files through server-side data compression', 'It automatically activates web search to supplement missing information in the document', 'It gives Claude more processing time to read the file more thoroughly and respond more precisely', 'It internally converts PDFs into structured Excel tables before Claude analyzes them'], correct: 2, explanation: 'Extended thinking mode increases analytical depth — especially important for complex or long documents.' },
  { q: 'What are the six elements of the ideal prompt structure?', options: ['Title, text, format, length, language, and model selection for consistent results', 'Question, context, roles, output, validation, and post-processing as a quality chain', 'Persona, goal, tone, example, format, and constraint according to the PETEF framework', 'Task, context, background data, instructions, examples, and reminders'], correct: 3, explanation: 'The six prompt elements: task, context, background data, instructions, examples, reminders.' },
  // Module 01 — Beginner's Course & Work Functions
  { q: 'What distinguishes global preferences from a system prompt in a Project?', options: ['Global preferences apply automatically in every new chat; system prompts only in the respective Project', 'System prompts are processed faster because Claude caches them at startup', 'Global preferences are paid; system prompts are free in the Pro version', 'Both instruments are technically identical — the name differs only by usage context'], correct: 0, explanation: 'Global preferences = permanently active for every new chat. System prompts apply only to the defined context.' },
  { q: 'What is meant by "Deep Research" in Claude?', options: ['A function for searching all previous chats and saved documents in the account', 'A mode in which Claude independently researches over multiple steps and creates a report', 'Opening multiple research chats in parallel that Claude then automatically summarizes', 'A database query function for specialized databases like Bloomberg or Statista'], correct: 1, explanation: 'Deep Research = Claude works autonomously over multiple research steps and delivers a structured final report.' },
  { q: 'For which Excel-related tasks is Claude best suited?', options: ['Directly executing macros and automatically sending Excel reports by email', 'Converting Excel files into other formats like PDF or Google Sheets', 'Explaining formulas, writing VBA macros, and designing data transformations', 'Real-time synchronization of Excel with external systems like SAP or Oracle'], correct: 2, explanation: 'Claude can explain formulas, write VBA, and plan transformation logic — execution remains in Excel.' },
  { q: 'What is a connector in Claude?', options: ['A physical interface module for the Claude desktop app on Windows systems', 'A technical connection between two separate Claude chats for shared context', 'A specially trained Haiku submodel for connection tasks in enterprise accounts', 'A link to external services like Gmail, Google Drive, or Slack for direct integration'], correct: 3, explanation: 'Connectors link Claude to external services — e.g. Claude can directly access Google Drive or Calendar.' },
  // Module 02 — Projects & Memory
  { q: 'What is the main purpose of "Projects" in Claude?', options: ['To permanently save context, documents, and instructions for a specific topic', 'To manage multiple users simultaneously and jointly access the same chat', 'To archive chats by topic so older conversations can be found more easily', 'To automatically switch the model within a Project to Opus for maximum quality'], correct: 0, explanation: 'Projects = outsourced brain with permanent context, documents, and instructions for specific topics.' },
  { q: 'How many characters can a system prompt in a Claude Project contain at maximum?', options: ['2,000 characters — equivalent to about one page of basic role instructions', '10,000 characters — sufficient for detailed role instructions and extensive context', '500 characters — to maintain Claude\'s processing speed in the Project', '2,000 words — measured in words rather than characters since character count varies by language'], correct: 1, explanation: 'System prompts in Projects can contain up to 10,000 characters — enough for detailed role instructions.' },
  { q: 'What distinguishes active remembering from passive memory in Claude?', options: ['There is no technical difference — both terms describe the same feature in the account', 'Passive memory is more precise because it is manually curated and validated by the user', 'Active remembering saves information permanently across chats; passive applies only in the current chat', 'Active remembering requires a separate upgrade and is not available in the free version'], correct: 2, explanation: 'Active remembering (Memory) saves information across chats. Passive = only available in the current context.' },
  { q: 'What advantage does a system prompt in the Project offer over repeating instructions in every chat?', options: ['System prompts can directly load and process files, unlike normal prompts', 'Projects with system prompts are treated with higher priority by Claude than regular chats', 'The system prompt reduces token costs because Claude generates shorter answers as a result', 'It is automatically active in every new chat of the Project — no re-briefing needed'], correct: 3, explanation: 'A system prompt in the Project applies automatically to all chats in that project — saves time and ensures consistency.' },
  { q: 'Why is it useful to upload project-related documents directly into a Claude Project?', options: ['They are available as context in every project chat without needing to be re-uploaded each time', 'Claude processes uploaded documents in a Project three times faster than in regular chats', 'Documents are automatically converted into structured knowledge entries for the model', 'Only files uploaded in Projects can be combined with extended thinking mode'], correct: 0, explanation: 'Project documents are permanently available — Claude automatically accesses them without re-uploading.' },
  // Module 03 — AI Ethics & Security
  { q: 'What does the "Lethal Trifecta" describe in the AI security context?', options: ['Three AI models being used simultaneously that influence each other\'s security', 'AI has access to private data, reads external content, and can send data outward', 'Simultaneously activating web search, file upload, and a connector in one chat', 'Three common errors: weak password, missing 2FA, and no incognito mode'], correct: 1, explanation: 'Lethal Trifecta: private data + external content + outgoing connections — the combination enables AI hijacking by attackers.' },
  { q: 'Who owns intellectual property created with the company\'s AI tool?', options: ['The user, since the creative prompt formulation is copyright-protected', 'The AI provider Anthropic, since Claude performs the essential creative work', 'The employer, since the company account was used — legal claim rests with the company', 'No one — internationally, AI-generated outputs are considered public domain'], correct: 2, explanation: 'Using the company\'s AI subscription = the employer has a legal claim to the resulting intellectual property.' },
  { q: 'How regularly should active connectors be reviewed and unused ones disconnected?', options: ['Once at initial setup is enough, as long as no suspicious activity occurs', 'Once a year as part of the regular IT security audit of the company\'s IT department', 'Only when there is concrete suspicion of misuse or after external security warnings', 'Monthly — check settings and disconnect everything that is not actively needed'], correct: 3, explanation: 'Monthly review of connectors: open settings and disconnect everything that is not actively being used.' },
  { q: 'Why must the company\'s Gmail not be connected to a personal Claude account?', options: ['Personal accounts without an enterprise agreement offer no data protection guarantees for company data', 'Gmail connections to Claude are technically impossible — only Workspace works', 'Personal accounts are too slow to process the message volume of a company mailbox', 'Company emails are AES-256 encrypted and cannot technically be decrypted by Claude'], correct: 0, explanation: 'Personal accounts without an enterprise agreement offer no data protection guarantees for company data.' },
  { q: 'What is "Prompt Injection" in the AI security context?', options: ['A prompt technique in which multiple instructions are nested and combined', 'An attack where malicious instructions are embedded in external content that the AI executes', 'The insertion of variables like {Name} or {Date} into pre-built prompt templates', 'A method for prompt optimization through automatic testing of multiple formulations'], correct: 1, explanation: 'Prompt Injection: attackers hide commands in web pages or documents — the AI executes them when it reads the content.' },
  { q: 'What should you ensure before entering sensitive company data into Claude?', options: ['Activate incognito mode and turn on extended thinking mode for secure processing', 'Choose Opus, since unlike Sonnet it does not store inputs for training', 'Use the IEG Enterprise Account and anonymize data if necessary before entering', 'Deactivate web search and all connectors so no data is transmitted externally'], correct: 2, explanation: 'Sensitive data belongs in the IEG Enterprise Account with agreements and security guarantees — not in personal accounts.' },
  // Module 04 — Skills & Automation
  { q: 'What is a Claude Skill?', options: ['One of the languages Claude can process natively without quality loss', 'An external plugin from a certified third-party provider installed via the Claude Marketplace', 'A security protocol that protects Claude from unauthorized access in enterprise environments', 'A saved work instruction that makes complex workflows reproducible and automatable'], correct: 3, explanation: 'Skills save workflows permanently — a single prompt triggers an entire defined process.' },
  { q: 'What is the difference between a skill and a plugin in Claude?', options: ['Skills are individual saved capabilities; plugins bundle multiple functions or services', 'Plugins are free in the basic version; skills require a Pro subscription', 'Skills work offline without an internet connection; plugins require an active server', 'There is no functional difference — both terms are used synonymously for the same feature'], correct: 0, explanation: 'Skill = single saved capability. Plugin = bundle of multiple functions or services.' },
  { q: 'How is a new skill created most efficiently?', options: ['Write the instructions manually as a YAML file and import via settings', 'First solve the task in the chat and test it, then instruct Claude to create a skill from it', 'Wait until Claude automatically generates a skill suggestion after 10 similar chats', 'Buy a pre-built skill from the Claude Marketplace and adapt it to your own needs'], correct: 1, explanation: 'Best practice: first solve it in the chat and verify the result, then ask Claude to save the workflow as a skill.' },
  { q: 'What makes a skill particularly valuable in a team context?', options: ['It is tied to a specific device and cannot accidentally be used on other devices', 'It runs fully automatically in the background without user input, as long as the device is on', 'It can be used in any chat and shared with colleagues, allowing expert knowledge to scale', 'It only works with the Opus model, which provides the necessary computing power for skills'], correct: 2, explanation: 'Skills are available across chats and can be shared in the team — making expert knowledge scalable.' },
  { q: 'What data protection aspect must be considered when using the Claude Excel add-in for financial models?', options: ['The selected cell ranges are transmitted to Anthropic servers — handling of sensitive data must be conscious', 'The add-in permanently stores all cell contents in Claude\'s memory and outputs them in other chats', 'All open Excel files in the background are automatically transmitted, not just the active selection', 'Claude can autonomously start external database queries based on the table data and pull in data'], correct: 0, explanation: 'The add-in transmits selected ranges to Claude\'s servers. For sensitive financial data: anonymize first or use the IEG Enterprise Account.' },
  // Module 05 — Finance Automation
  { q: 'What is the workflow of the "Super Skill" in finance automation?', options: ['Data Cleaning → clean Excel output → interactive Dashboard → PowerPoint presentation', 'PowerPoint draft → Dashboard design → data cleaning → Excel export as final step', 'Excel import → PDF summary → PowerPoint slides → interactive web dashboard', 'Dashboard draft → Excel validation → Data Cleaning → PowerPoint as foundation'], correct: 0, explanation: 'Super Skill chain: 1. Data Cleaning → 2. Clean Excel → 3. Dashboard → 4. PowerPoint — all with one prompt.' },
  { q: 'What is the main advantage of the Dynamic Dashboard Builder in finance automation?', options: ['It creates pre-built static PDF reports with professional corporate design for clients', 'It generates interactive HTML dashboards with drill-down functionality — click shows detail reports', 'It loads real-time data directly from SAP, Bloomberg, or other ERP systems via connectors', 'It automatically sends finished reports via Outlook connector to predefined distribution lists'], correct: 1, explanation: 'The Dashboard Builder creates interactive HTML — click on a name to see all detailed reports (drill-down).' },
  { q: 'Why is a separate Branding Skill created?', options: ['Because Claude fundamentally cannot generate formatted outputs without a saved branding', 'Because corporate designs must be registered as trade secrets by law', 'So that all outputs automatically carry the corporate design — colors, styles, and rules centrally saved', 'To visually customize the Claude interface for all users in the company'], correct: 2, explanation: 'The branding skill stores colors, styles, and design rules — every output automatically looks professional and consistent.' },
  { q: 'What is a typical strength of the Claude PowerPoint add-in in the presentation workflow?', options: ['Claude automatically compresses all images in the presentation for faster loading', 'Claude exports finished presentations directly as PDF and sends them via Outlook connector', 'Claude creates complete slides including speaker notes from text summaries or data tables', 'Claude scans all existing slides and automatically generates a structured table of contents at the beginning'], correct: 2, explanation: 'The PowerPoint add-in creates complete slides with content and speaker notes from an outline or data table — directly in the sidebar without copy-paste.' },
  { q: 'What advantage does the modular skill approach (multiple individual skills rather than one large one) offer?', options: ['Modular skills can be independently updated, combined, and reused in different workflows', 'A single large skill is always more reliable because fewer handover points arise', 'Modular skills run exclusively on the Opus model for maximum process stability', 'There is no qualitative difference — modularity is only a stylistic feature without functional advantage'], correct: 0, explanation: 'Modularity: improve each skill individually, combine freely, use in different contexts.' },
  // Module 06 — Claude Cowork
  { q: 'How does Claude Cowork fundamentally differ from a normal chatbot?', options: ['Cowork answers the same questions only faster, but does not act independently', 'Cowork is an agent that independently opens, renames, moves files, and controls programs', 'Cowork is a pure cloud function and deliberately has no access to local files', 'Cowork is a separate language model with no connection to the actual Claude model'], correct: 1, explanation: 'Cowork is an AI agent: the model is the brain, Cowork is the hands that actively control files and programs.' },
  { q: 'What prerequisite applies to using Claude Cowork?', options: ['The Claude Desktop App for Mac or Windows combined with an active Pro subscription', 'A free account is sufficient if opened in the mobile browser of a smartphone', 'A pure Team contract that is exclusively unlocked via the web interface', 'An additional server installation operated centrally in the corporate network'], correct: 0, explanation: 'Cowork runs exclusively via the Desktop App (Mac/Windows) and requires a Pro subscription.' },
  { q: 'Why must Cowork be explicitly assigned individual local folders?', options: ['So that processing speed noticeably increases on particularly large hard drives', 'Because otherwise Cowork would automatically outsource all data to an external cloud', 'To correctly bill the credit limit of the Pro subscription', 'Sandboxing: Cowork only works in approved areas, protecting all remaining data'], correct: 3, explanation: 'Security sandboxing: Cowork may only work in explicitly approved folders — the rest of the private data remains protected.' },
  { q: 'How does Cowork save information beyond a single session?', options: ['Not at all — all information is lost after each completed task', 'In a centrally encrypted cloud database that Anthropic provides permanently', 'In Markdown files in the project folder, because it lacks built-in session memory', 'Exclusively in RAM, as long as the computer remains continuously switched on'], correct: 2, explanation: 'Cowork has no built-in session memory and therefore uses Markdown files in the project folder for permanent storage.' },
  { q: 'What applies to a running Cowork task and the appropriate model choice?', options: ['The app must remain open; for complex analyses Opus is suitable, for sorting Sonnet', 'The app may be closed, the task continues in the cloud, the model choice is irrelevant', 'The task runs exclusively with Haiku, and closing the app has no impact whatsoever', 'Opus is mandatory for every task no matter how simple, otherwise Cowork will not start'], correct: 0, explanation: 'Session Persistence: the app must remain open. Model choice: Sonnet for sorting, Opus for complex analyses (more credits).' },
  // Cross-module in-depth questions
  { q: 'What distinguishes Opus from Sonnet when used for complex financial or market analyses?', options: ['Opus is significantly slower than Sonnet but delivers identical quality for the same tasks', 'Sonnet has a larger context window than Opus and can process more documents simultaneously', 'Opus integrates sources and studies more deeply into the analysis; Sonnet is more efficient for routine tasks', 'There is no qualitative difference — the model choice only affects speed, not depth'], correct: 2, explanation: 'Opus for deep research with sources; Sonnet for daily routine work with a good balance of quality and speed.' },
  { q: 'What distinguishes a skill from a Project system prompt?', options: ['No difference — both instruments fulfill the same function under different names', 'Projects are more flexible than skills because they combine documents and instructions', 'Skills fundamentally require a Pro subscription; system prompts are available in all versions', 'Skills are usable cross-chat in any context; system prompts only apply in the respective Project'], correct: 3, explanation: 'Skills: universally applicable in any chat. System prompts: apply only within the defined Project.' }
];

const PASS_THRESHOLD_EN = 70;
