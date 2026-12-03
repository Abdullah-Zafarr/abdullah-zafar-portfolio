const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const iconify = (root = document) => window.lucide?.createIcons({ attrs: { 'stroke-width': 2 }, root });

const links = {
  github:'https://github.com/Abdullah-Zafarr',
  linkedin:'https://www.linkedin.com/in/abdullahz-dev/',
  email:'mailto:abdullahzafar.codes@gmail.com',
  codeforces:'https://codeforces.com/profile/rodrickkkk'
};
const routes = {
  home:'./',
  projects:'projects/',
  experience:'experience/',
  about:'about/',
  blog:'blog/',
  contact:'contact/'
};
const files = {
  logo:'assets/icons/logo.webp?v=41',
  resume:'assets/documents/Abdullah-Zafar-Resume.pdf?v=2',
  portrait:'assets/images/profile/abdullah-zafar.webp?v=41',
  spiralCert:'assets/images/certificates/spiral-lab-cert.png',
  bricklixCert:'assets/images/certificates/bricklix-cert.jpg',
  niitLetter:'assets/images/certificates/niit-letter.png'
};

const clearParam = key => {
  const url = new URL(window.location);
  if (url.searchParams.has(key)) {
    url.searchParams.delete(key);
    history.replaceState(null, '', url);
  }
};

const profileMemes = {
  Recruiter: 'assets/images/profile/recruiter-meme.webp?v=41',
  Client: 'assets/images/profile/client-meme.webp?v=41',
  Developer: 'assets/images/profile/developer-meme.webp?v=41',
  Explorer: 'assets/images/profile/explorer-meme.webp?v=41'
};

const projects = [
 {
   id:'voice',
   title:'Production-Grade Voice Agent',
   short:'Voice AI',
   image:'assets/images/projects/voice-ui.webp?v=41',
   rank:'1',
   year:'2026',
   match:'98%',
   runtime:'Sub-750ms',
   rating:'PG',
   desc:'A full-duplex conversational voice system with Twilio telephony, WebSocket audio, Deepgram STT, and sub-750ms Groq inference.',
   stack:['TypeScript','Twilio','Deepgram','Groq'],
   repo:'https://github.com/Abdullah-Zafarr/Production_Grade_Voice_Agent'
 },
 {
   id:'clinical',
   title:'Autonomous Clinical Reporter',
   short:'Clinical AI',
   image:'assets/images/projects/clinical.webp?v=41',
   rank:'2',
   year:'2026',
   match:'96%',
   runtime:'99.4% accuracy',
   rating:'16+',
   desc:'An event-driven healthcare platform that converts unstructured medical scans into validated, standardized diagnostic reports.',
   stack:['TypeScript','LangGraph','Pydantic','Gemini'],
   repo:'https://github.com/Abdullah-Zafarr/Autonomous-Clinical-Reporter',
   demo:'https://www.youtube.com/playlist?list=PLGJAsw1wY5LY',
   demoLabel:'Watch in Action',
   demoIcon:'youtube'
 },
 {
   id:'analyst',
   title:'LLM Data Analyst',
   short:'DataMind AI',
   image:'assets/images/projects/analyst.webp?v=41',
   rank:'3',
   year:'2026',
   match:'95%',
   runtime:'91% self-fix',
   rating:'PG',
   desc:'A conversational analyst that translates natural language into sandboxed Pandas execution with self-correcting debug loops.',
   stack:['Python','Pandas','Streamlit','Groq'],
   repo:'https://github.com/Abdullah-Zafarr/LLM-Data-Analyst-Groq'
 },
 {
   id:'design-archive',
   title:'Design Archive — 73 Web Design Studies',
   short:'Design Archive',
   image:'assets/images/projects/design-archive.webp?v=41',
   rank:'4',
   year:'2026',
   match:'97%',
   runtime:'73 builds',
   rating:'PG',
   genre:'Web Design & UI Systems',
   desc:'A curated archive of 73 standalone HTML, CSS, and vanilla JS web design recreations built with 2 Quiet + 1 Loud color systems and editorial grids.',
   stack:['HTML5','CSS3','JavaScript','UI/UX'],
   repo:'https://github.com/Abdullah-Zafarr/Design-Archive',
   hasCollection:true
 },
 {
   id:'collabboard',
   title:'CollabBoard — Real-Time Kanban Workspace',
   short:'CollabBoard',
   image:'assets/images/projects/collabboard.webp?v=41',
   rank:'5',
   year:'2026',
   match:'97%',
   runtime:'Live sync',
   rating:'PG',
   desc:'A realtime collaborative Kanban workspace built with Next.js and Supabase, featuring shared workspaces, drag-and-drop tasks, and instant multi-user synchronization.',
   stack:['Next.js','Supabase','TypeScript','TailwindCSS'],
   repo:'https://github.com/Abdullah-Zafarr/collabboard-nextjs',
   demo:'https://collabboard-nextjs.vercel.app'
 },
 {
   id:'rag',
   title:'Native RAG Architecture',
   short:'Native RAG',
   image:'assets/images/projects/rag.webp?v=41',
   rank:'6',
   year:'2026',
   match:'94%',
   runtime:'42ms retrieval',
   rating:'PG',
   desc:'A production RAG engine built from scratch with OCR ingestion, vector-store purging, Groq streaming, and grounding telemetry.',
   stack:['Python','ChromaDB','OCR','Groq'],
   repo:'https://github.com/Abdullah-Zafarr/Native-RAG-Architecture'
 },
 {
   id:'multimodal',
   title:'Multimodal Agentic Workflow',
   short:'Agent Workflow',
   image:'assets/images/projects/multimodal.webp?v=41',
   rank:'7',
   year:'2026',
   match:'92%',
   runtime:'Multi-tool',
   rating:'PG',
   desc:'An agentic engine combining web search, audio extraction, Gemini Multimodal, cleanup, and dual CLI/Streamlit interfaces.',
   stack:['Python','Gemini','SerpAPI','Streamlit'],
   repo:'https://github.com/Abdullah-Zafarr/Multimodal-Agentic-Workflow'
 },
 {
   id:'memory',
   title:'Mem0 Graph Memory Engine',
   short:'Memory Engine',
   image:'assets/images/projects/memory.webp?v=41',
   rank:'8',
   year:'2026',
   match:'91%',
   runtime:'Long-term',
   rating:'PG',
   desc:'A persistent memory agent with multi-session facts, contradiction overrides, Qdrant storage, and context telemetry.',
   stack:['Python','Mem0','Qdrant','Agents'],
   repo:'https://github.com/Abdullah-Zafarr/Mem0-Graph-Memory-Engine'
 }
];

const designArchiveStudies = [
  ['Atelier 964','Air-Cooled Restomod Studio','sportscarstudio_obsidianblack+offwhite+mintgreen',['#040404','#F4F5F3','#84C6A9']],
  ['VOGUE','Monochrome Editorial','fashioneditorial_skeletoncream+deepblack+pinegreen',['#FDFDFD','#060606','#016030']],
  ['FORME','Architecture Studio','architecturestudio_persianblue+cream+amber',['#16284C','#EFE8DA','#FFB92E']],
  ['Ventura','Strategy Firm','strategyfirm_voidblack+white+chromaticspectrum',['#050506','#F7F7F7','#FF1A00']],
  ['Aspro Hotel','Kimolos','boutiquehotel_whitewash+olivegreen+bougainvilleapink',['#EBE7E2','#313607','#D9399C']],
  ['KALDA','Glacier Expeditions','glaciertours_blackbasalt+bone+glacierblue',['#0B1013','#E8F3F6','#1BA6CD']],
  ['FROMZER(O)','Interactive Web Studio','webstudio_obsidian+warmgold+crimsonred',['#070506','#F2D27A','#E33339']],
  ['ATELIER RUO','Ceramics Studio','ceramicsstudio_rawclay+ironbrown+turquoise',['#D0BCAC','#461C0C','#269991']],
  ['SIDE A SOCIETY','Vinyl Club','vinylclub_dustypurple+charcoal+gold',['#6B5B7B','#2B2B2E','#F2C14E']],
  ['Vesper','Motion & Interaction Layer','motionlayer_obsidian+indigo+mint',['#030508','#5558E8','#52F2C8']],
  ['OLTREMARE','Hand-Ground Pigments','pigmentshop_peachplaster+terracotta+ultramarine',['#E2C3B0','#712F16','#303EE0']],
  ['SANGUINA','Tarocco Blood Orange Soda','sodabrand_bloodorange+cream+aqua',['#C62402','#F8EEDB','#1EF2F5']],
  ['VELOUR','Hear Every Detail','earbuds_black+white+hotpink',['#020106','#F2EFEA','#FF2E8A']],
  ['BASEMENT SEVEN','Jazz Cellar','jazzclub_creampaper+risoteal+fluorescentpink',['#F8DBC1','#1D646C','#EA4F88']],
  ['BRAVEHOUSE','Bold Ideas','creativeagency_tangerine+black+cobaltblue',['#F96202','#141414','#2340FF']],
  ['FluxEdit','AI Video Editor','videoeditor_midnightblack+electricblue+cantaloupeorange',['#02070A','#0297DE','#FC734D']],
  ['HANARE','Kyoto Ryokan','ryokanhotel_stonegrey+deepindigo+vermilion',['#B8BECB','#142950','#E93D0D']],
  ['ALTAVAL','Ski Resort','skiresort_babyblue+indigonavy+bumblebeeyellow',['#4DBEFF','#001F59','#FFF800']],
  ['Fold','Dance House','dancehouse_deepteal+icewhite+magentapink',['#001B1E','#F6FBFE','#FF60B5']],
  ['OFFSET OFFICE','Guilloché Press','printpress_newsprint+ultramarine+geranium',['#F0EBDA','#253FA4','#E94643']],
  ['STRATA','Run On Layers','runningshoes_deepviolet+white+electriclime',['#3F066D','#F4F2F6','#C3F53A']],
  ['Relay','Autonomous Workflow Handoffs','workflowautomation_obsidian+smokeglass+electriclime',['#090C08','#121810','#CCF646']],
  ['LINNAEA','Butterfly House','butterflyhouse_oldpaper+deepumber+morphoblue',['#EBC99D','#411E04','#0B5CD5']],
  ['KUURA','Lake Sauna & Ice Hole','lakesauna_bluesnow+frostwhite+amberlight',['#24497C','#DCE6F1','#FAA944']],
  ['KOICHA','Uji Matcha','tearoom_deepplum+ricewhite+matchagreen',['#3D1219','#F7E9D7','#95CA41']],
  ['AMARENA','Torino Gelateria','gelateria_butter+roast+morello',['#F2DA91','#402A27','#A2213A']],
  ['CAPELINA','Positano Millinery','hatbrand_butteryellow+chocolate+cobalt',['#FDD77A','#421E0E','#0F41B5']],
  ['HACKLE SUPPLY CO.','Fly Tying','flytying_damson+vellum+chartreuse',['#372436','#E9D9B6','#D7ED44']],
  ['Yankee','Streetwear Capsule','streetwear_warmpaper+cobaltblue+hotpink',['#F1ECE5','#19346B','#FF4FA3']],
  ['YUZU','Sparkling Citrus','sparklingbeverage_mandarinorange+forestgreen+crestyellow',['#FD550A','#015D47','#EDE8D8']],
  ['Designova','Agency','designagency_obsidianblack+blazeorange+glacierblue',['#0C0C0A','#F15419','#77E7FE']],
  ['VELLUTO','Made-to-Order Sofas','furnitureshop_lilac+deepplum+velvetgreen',['#C9BBD8','#3F0820','#52AE4C']],
  ['Enormous Tunes','Nora En Pure','musiclabel_cobaltblue+snowwhite+signalred',['#2E61B4','#F2F4F7','#E1252C']],
  ['NOCTURNE','After Dark Cultural Journal','culturaljournal_obsidianblack+cobaltblue+vermilionred',['#06090C','#0B0A3D','#F32629']],
  ['MindVision','Neural Telemetry','neurotech_cloudywhite+galacticviolet+bubblegumpink',['#F0F0F4','#5B46FF','#F75CC0']],
  ['Kinetic','Motion Studio','motionstudio_tangerineorange+white+acidlime',['#EE5001','#FFFFFF','#C8FD03']],
  ['SOMA®','Digital Studio','creativeagency_deepplum+electricviolet+acidlime',['#221331','#7540F5','#D6FA4A']],
  ['VETRERIA BRINA','Murano Glassworks','glassworks_rosemarble+oxblood+jadegreen',['#DCA997','#5C1310','#23B781']],
  ['ORA GARDA','Sailing School','sailingschool_lakeblue+navy+sunyellow',['#80B4E3','#0D2143','#FEDF17']],
  ['RITMO LISBOA','Ribbon Finals','rhythmicgymnastics_petrolblue+ivory+saffrongold',['#002D37','#FEF0DD','#F7A724']],
  ['Visionary Intelligence','AI Consulting','aiconsulting_sealblue+navyblue+crimsonpink',['#DBF2FC','#072D59','#FD6E88']],
  ['Citra','Sparkling Lemonade','lemonade_lemonyellow+charcoal+electriclavender',['#FCD425','#242426','#894DF9']],
  ['CRUX','Climbing Rope','climbingrope_midnightblue+moonlightwhite+leafylemon',['#040915','#EEF0EB','#BBF600']],
  ['VERDANÉ','Living Terrarium Studio','terrariumstudio_sagegreen+concretegrey+burntamber',['#9CAF88','#A7A7A7','#CC5500']],
  ['Big Leaf Energy','Statement Plant Shop','plantshop_forest+cream+coral',['#2F4A3A','#F3EBDD','#FF7F5A']],
  ['STRAND','Next-Gen Wearables','wearabletech_burgundy+warmcream+scarlet',['#59040E','#F6E5D4','#D61B24']],
  ['Flowform','Performance Marketing','marketingagency_linencream+deepblack+psychedelicblue',['#FBF1E7','#040203','#002CFE']],
  ['Modern Heritage','Autumn Collection','heritagefashion_ceruleanblue+warmivory+crimsonred',['#175A7B','#F7F4EE','#A81016']],
  ['LUMEN AQUARIUM','Biolume Marine','aquarium_deepseablue+foamwhite+sunsetorange',['#012438','#DBF4FC','#F16F1B']],
  ['ARC','Global Finance','fintech_flamingopink+plumpink+electricblue',['#FAC7E1','#A5467C','#004AFD']],
  ['BASE CLUB','SocialFi','socialclub_redorange+snowywhite+yellowpunk',['#FD4000','#FAFAFA','#E0F354']],
  ['Triana','Flamenco Festival','flamencofestival_deepteal+bone+magenta',['#012A23','#F9EFDB','#C12589']],
  ['Yankees','Atelier Lookbook','fashionlookbook_softsand+mochagreen+watermelonpink',['#F0E5DB','#474329','#FC75B4']],
  ['SWEET TAPE','Masking Tape Brand','stationerybrand_fieryorange+sunshineyellow+neonlime',['#F04400','#FFD91A','#D0F030']],
  ['Rawables.','Graphics Vault','graphicassets_onyxblack+electricindigo+tropicalmint',['#01010D','#6331FB','#88F9C0']],
  ['Pelmatech Tactile','Health Companion','healthcompanion_pearlwhite+deepplum+berrypink',['#EFEAEF','#2E071F','#E93E8A']],
  ['Lunar Oasis','Desert Residences','realestate_powderblue+lavenderwhite+sunsetpeach',['#8DB9F0','#E9E8F8','#F5B69E']],
  ['Crestline Golf','Sanctuary Club','golfclub_midnightteal+softpearl+neonlime',['#0B3048','#F2F0E9','#B9F12F']],
  ['UPFLUENCE','Creator Growth','creatoragency_skyblue+cloudywhite+amberred',['#529BF5','#F5F6FA','#EE3F24']],
  ['Recognito.','Web3 Validator & Security','web3security_obsidianblack+white+flameorange',['#050404','#F8F8F8','#FF5400']],
  ['Monolith Studio','Featured Work','brandstudio_mintgreen+pureblack+vividred',['#39F0AE','#000000','#FF0000']],
  ['BAREFOOT','Bali Surf Sandals','sandalbrand_navy+sand+tangerine',['#1B2A4A','#E8D8B9','#FF8C2B']],
  ['Pelmatech','Health Companion','healthcompanion_royalpurple+white+sunglowgold',['#683EE8','#FFFFFF','#FECF2E']],
  ['LUMORA','Illustration Studio','illustrationstudio_inkblack+warmivory+electricteal',['#031211','#E8E4D3','#00AEBB']],
  ['BLUE BLOOM','Botanical Study','botanicalstudio_midnightnavy+cobaltblue+brightred',['#021861','#255DCE','#DE1110']],
  ['IMPACT','Strategy Studio','creativestudio_deepgraphite+cloudwhite+sunshineyellow',['#1C1D20','#F2F4F1','#FFC928']],
  ['Transform9+','Voice AI','voiceai_sapphireblue+oceanblue+neonjade',['#0B125E','#1C4FD8','#0AD08C']],
  ['Fernhill','Garden Architecture','landscaping_forestgreen+warmsand+clay',['#1F3B2C','#ECE2CF','#C2643F']],
  ['SILENT POWER','Architectural Acetate Eyewear','eyewearbrand_egyptianblue+stoneblue+scarletred',['#03203D','#639CC5','#EB2F33']],
  ['FIELD / FORM','Landscape Studio','landscapefilm_charcoal+earthbrown+burntamber',['#090907','#6C5636','#B99D73']],
  ['Ridgeline','Architectural Roofing','roofing_slatecharcoal+offwhite+safetyorange',['#2A2E35','#F4F1EA','#FF6B1A']],
  ['.31 FOR 31','Horror Tape Archive','horrorarchive_jetblack+mossgreen+neonemerald',['#000000','#6D8F63','#39FF88']],
  ['Northgate','Heating Engineering','heatingservice_deepnavy+white+clay',['#13213F','#FFFFFF','#C2643F']]
];
const ARCHIVE_THUMB_BASE = 'assets/images/design-archive/thumbs/';
const ARCHIVE_FULL_BASE = 'assets/images/design-archive/full/';
const ARCHIVE_REPO_BASE = 'https://github.com/Abdullah-Zafarr/Design-Archive/tree/main/';
const ARCHIVE_BATCH_SIZE = 12;
let archiveVisibleCount = 0;
let activeLightboxIdx = -1;

const notifications = [
  { title:'Spiral Lab Internship Completed', time:'Just now', desc:'Graduated intensive 3-month AI & Automation fellowship (Batch 3) with verified completion credential.', icon:'award' },
  { title:'Production Voice Agent v2.0', time:'Today', desc:'Sub-750ms latency full-duplex telephony live on GitHub.', icon:'phone-call' },
  { title:'Autonomous Clinical Reporter', time:'Yesterday', desc:'Standardized diagnostic ultrasound reporter with 99.4% accuracy.', icon:'activity' },
  { title:'Codeforces Rank #70', time:'2 days ago', desc:'Ranked 70th in Pakistan with 100+ day daily streak.', icon:'trophy' },
  { title:'Resume AZ-2026 Updated', time:'This week', desc:'Full resume with production AI metrics available for download.', icon:'file-check' }
];

const articles = [
  {
    id: 'voice-latency',
    title: 'Architecting a Sub-750ms Conversational Voice Agent with Twilio & Groq',
    short: 'Sub-750ms Voice AI',
    category: 'Voice AI',
    date: 'Aug 2026',
    readTime: '6 min read',
    tag: 'TELEPHONY & AUDIO',
    badge: 'FEATURED EDITORIAL',
    featured: true,
    image: 'assets/images/projects/voice-ui.webp?v=41',
    summary: 'A deep architectural breakdown on budgeting latency across Twilio WebSocket media streams, Deepgram Nova-2 STT, Groq Llama-3-70B streaming inference, and audio chunk pipelines.',
    repo: 'https://github.com/Abdullah-Zafarr/Production_Grade_Voice_Agent',
    stack: ['Twilio', 'WebSockets', 'Deepgram', 'Groq', 'TypeScript'],
    content: `
      <p class="lead-p">In conversational voice systems, human turn-taking happens naturally within a <strong>500ms to 750ms window</strong>. Any delay beyond 800ms breaks conversation rhythm, causing unnatural pauses, awkward silence, and accidental interruptions.</p>
      
      <h3>The Anatomy of a Latency Budget</h3>
      <p>To deliver real-time conversations over standard PSTN phone lines, every single millisecond must be accounted for across the pipeline:</p>
      <ul>
        <li><strong>Twilio Audio Packetization & WebSockets</strong>: ~120ms (8kHz mu-law audio streamed over full-duplex WS).</li>
        <li><strong>Speech-to-Text (Deepgram Nova-2)</strong>: ~140ms (streaming endpointing with interim transcription events).</li>
        <li><strong>LLM Time-to-First-Token (Groq Llama-3-70B)</strong>: ~180ms (accelerated LPU streaming token output).</li>
        <li><strong>Text-to-Speech Generation & Audio Buffering</strong>: ~160ms (sentence-chunked streaming synthesis).</li>
        <li><strong>Total Round-Trip Telephony Latency</strong>: <strong>~600–680ms</strong>.</li>
      </ul>

      <h3>Handling Interruptions & Full-Duplex Barge-in</h3>
      <p>A classic failure mode of early voice bots is talking over the human caller. We implemented a dual-stream cancellation queue: as soon as the Deepgram interim endpoint detects speech energy from the caller, the active audio playback buffer is instantly purged and the Groq generation stream is aborted.</p>

      <pre><code>// Interruption clearing & audio stream abort
ws.on('message', (data) => {
  const msg = JSON.parse(data);
  if (msg.event === 'media') {
    deepgramLive.send(msg.media.payload);
  } else if (msg.event === 'interruption') {
    activeTTSStream.abort();
    twilioStream.send(JSON.stringify({ event: 'clear' }));
  }
});</code></pre>

      <h3>Production Telephony Key Takeaways</h3>
      <p>Never wait for an entire paragraph or thought to complete before triggering TTS. Yielding token buffers at natural punctuation boundaries (<code>.</code>, <code>,</code>, <code>?</code>) creates fluid human interaction without awkward dead air.</p>
    `
  },
  {
    id: 'native-rag',
    title: 'Zero-Framework RAG: Why We Replaced LangChain with Native ChromaDB & Python',
    short: 'Framework-Free RAG',
    category: 'RAG Architecture',
    date: 'Jul 2026',
    readTime: '8 min read',
    tag: 'PRODUCTION RETRIEVAL',
    badge: 'ARCHITECTURE',
    featured: false,
    image: 'assets/images/projects/rag.webp?v=41',
    summary: 'Heavy abstractions hide memory leaks, token waste, and debugging complexity. How we engineered a zero-framework RAG engine with OCR ingestion and vector purging.',
    repo: 'https://github.com/Abdullah-Zafarr/Native-RAG-Architecture',
    stack: ['Python', 'ChromaDB', 'OCR', 'Groq', 'FastAPI'],
    content: `
      <p class="lead-p">Frameworks like LangChain are convenient for 10-minute prototypes, but in high-throughput production environments, deep nested abstraction hierarchies make observability difficult, increase cold-start times, and hide memory leaks.</p>

      <h3>Why Native Python Beats Heavy Wrappers</h3>
      <p>By interacting directly with ChromaDB's native Python API and raw HTTP embedding endpoints, we reduced memory footprint by 45% and reduced retrieval overhead from 210ms down to 42ms.</p>

      <h3>The 4-Step Ingestion & Purge Lifecycle</h3>
      <ol>
        <li><strong>Raw OCR & Chunking</strong>: Tesseract/PDF parser outputs normalized markdown chunks with overlapping semantic boundaries.</li>
        <li><strong>Vector Space Purging</strong>: Old document versions are deterministically purged by hash index to avoid stale hallucination vectors.</li>
        <li><strong>Hybrid Re-Ranking</strong>: Vector similarity combined with BM25 keyword scoring for exact terminology matches.</li>
        <li><strong>Grounding Telemetry</strong>: Returning exact citation bounding boxes and source timestamps for 100% auditable answers.</li>
      </ol>

      <pre><code># Deterministic collection purging & batch upsert
def sync_document_collection(collection, doc_id: str, chunks: list[str]):
    # Purge existing vectors with metadata doc_id
    collection.delete(where={"doc_id": doc_id})
    
    # Upsert clean batches with embeddings
    embeddings = generate_batch_embeddings(chunks)
    collection.add(
        ids=[f"{doc_id}_{i}" for i in range(len(chunks))],
        documents=chunks,
        embeddings=embeddings,
        metadatas=[{"doc_id": doc_id, "chunk_idx": i} for i in range(len(chunks))]
    )</code></pre>

      <h3>Telemetry & Hallucination Prevention</h3>
      <p>We log cosine similarity distribution per retrieval query. If the top-k score falls below a calibrated threshold of 0.65, the system responds with a fallback confirmation rather than hallucinating unreliable text.</p>
    `
  },
  {
    id: 'clinical-agent',
    title: 'Autonomous Ultrasound & DICOM Parsing with Multi-Agent Guardrails',
    short: 'Clinical AI Reporter',
    category: 'Healthcare AI',
    date: 'Jun 2026',
    readTime: '7 min read',
    tag: 'CLINICAL SYSTEMS',
    badge: 'HEALTHCARE AI',
    featured: false,
    image: 'assets/images/projects/clinical.webp?v=41',
    summary: 'Converting unconstrained ultrasound scans into 99.4% validated diagnostic reports using LangGraph deterministic state machines and Pydantic validation.',
    repo: 'https://github.com/Abdullah-Zafarr/Autonomous-Clinical-Reporter',
    stack: ['LangGraph', 'Gemini', 'Pydantic', 'FastAPI', 'DICOM'],
    content: `
      <p class="lead-p">Medical diagnostic systems leave zero room for hallucinations. An incorrect measurement or omitted finding can compromise patient care. Here is how we achieved a <strong>99.4% validation rate</strong> converting DICOM ultrasound scans into structured medical reports.</p>

      <h3>State Machine Architecture with LangGraph</h3>
      <p>Rather than relying on a single prompt to parse images and format output, the workflow is partitioned into discrete deterministic nodes:</p>
      <ul>
        <li><strong>Ingestion & OCR Node</strong>: Extracts patient metadata, scan parameters, and acoustic probe markers.</li>
        <li><strong>Diagnostic Feature Extractor</strong>: Identifies anatomical measurements (e.g., organ dimensions, echogenicity, doppler velocity).</li>
        <li><strong>Pydantic Strict Validation Gate</strong>: Enforces schema compliance, physiological range boundaries, and standard medical terminology.</li>
        <li><strong>Self-Correction Loop</strong>: If validation fails, errors are passed back to the model with specific schema violations for immediate correction.</li>
      </ul>

      <pre><code>class UltrasoundReport(BaseModel):
    patient_id: str = Field(..., regex=r"^[A-Z0-9_-]{6,16}$")
    liver_span_cm: float = Field(..., ge=5.0, le=25.0)
    echogenicity: Literal["Normal", "Increased", "Decreased", "Coarse"]
    focal_lesions_identified: bool
    findings_summary: str = Field(..., min_length=20)</code></pre>

      <h3>Impact & Results</h3>
      <p>The system reduced radiology reporting turnaround time from 45 minutes to under 90 seconds while maintaining physician verification compliance.</p>
    `
  },
  {
    id: 'codeforces-engineering',
    title: 'From LeetCode to Top 70 on Codeforces: Algorithmic Systems Engineering',
    short: 'Codeforces & Algorithms',
    category: 'Algorithms',
    date: 'May 2026',
    readTime: '5 min read',
    tag: 'COMPETITIVE PROGRAMMING',
    badge: 'ALGORITHMS',
    featured: false,
    image: 'assets/images/projects/analyst.webp?v=41',
    summary: 'How competitive programming principles—memory cache locality, branch prediction, and constant-factor optimization—directly elevate production backend engineering.',
    repo: 'https://codeforces.com/profile/rodrickkkk',
    stack: ['C++', 'Algorithms', 'Data Structures', 'Performance'],
    content: `
      <p class="lead-p">Ranking in the <strong>Top 70 in Pakistan on Codeforces</strong> and maintaining a 100+ day streak taught me more about building scalable backend systems than any textbook.</p>

      <h3>What Competitive Programming Teaches You About Real Systems</h3>
      <ol>
        <li><strong>Algorithmic Complexity vs. Constant Factors</strong>: Big-O notation is essential, but in latency-critical systems (like sub-750ms voice pipelines), cache line alignment and memory locality matter just as much as asymptotic bounds.</li>
        <li><strong>Edge Cases Are Not Exceptions; They Are Requirements</strong>: When an online judge tests your code with 100 hidden test cases including max limits and null topologies, you develop instinctual rigor for defensive coding.</li>
        <li><strong>Debugging Under Pressure</strong>: Solving Div.2 and Div.1 problems with a 2-hour clock sharpens your mental tracer for finding off-by-one errors and memory leaks in minutes.</li>
      </ol>

      <pre><code>// Fast I/O and cache-friendly segment tree updates
struct SegTree {
    int n;
    vector&lt;long long&gt; tree;
    SegTree(int n): n(n), tree(4 * n, 0) {}
    
    void update(int node, int start, int end, int idx, long long val) {
        if (start == end) { tree[node] = val; return; }
        int mid = (start + end) &gt;&gt; 1;
        if (idx &lt;= mid) update(node &lt;&lt; 1, start, mid, idx, val);
        else update((node &lt;&lt; 1) | 1, mid + 1, end, idx, val);
        tree[node] = tree[node &lt;&lt; 1] + tree[(node &lt;&lt; 1) | 1];
    }
};</code></pre>

      <h3>Bridging the Gap to Production</h3>
      <p>The intuition gained from competitive programming translates directly into writing high-performance FastAPI backends, vector search pruning, and low-latency agent orchestrators.</p>
    `
  },
  {
    id: 'persistent-memory',
    title: 'Long-Term Agent Memory: Solving Contradictions with Graph Overrides',
    short: 'Graph Memory Engine',
    category: 'Agentic AI',
    date: 'Apr 2026',
    readTime: '6 min read',
    tag: 'GRAPH MEMORY',
    badge: 'PERSISTENCE',
    featured: false,
    image: 'assets/images/projects/memory.webp?v=41',
    summary: 'Moving beyond simple vector similarity: building dynamic memory trees that resolve factual contradictions across multi-turn agent sessions using Mem0 and Qdrant.',
    repo: 'https://github.com/Abdullah-Zafarr/Mem0-Graph-Memory-Engine',
    stack: ['Mem0', 'Qdrant', 'Python', 'Vector DB'],
    content: `
      <p class="lead-p">Traditional RAG fails when a user says <em>"Actually, I moved from Lahore to San Francisco"</em>. A naïve vector search will retrieve both facts with equal similarity, confusing the LLM into generating conflicting statements.</p>

      <h3>Dynamic Graph Overrides</h3>
      <p>Using Mem0 combined with Qdrant vector storage, we track episodic memory states with temporal validity stamps and contradiction resolution graphs.</p>

      <h3>Core Lifecycle</h3>
      <ul>
        <li><strong>Fact Extraction</strong>: Extracting atomic entity-attribute-value triples during conversational dialogue.</li>
        <li><strong>Contradiction Detection</strong>: Checking candidate triples against existing entity states.</li>
        <li><strong>Supersede Action</strong>: Invalidating obsolete memory nodes while keeping an auditable history trace.</li>
      </ul>

      <pre><code># Fact ingestion with contradiction resolution
def upsert_agent_memory(user_id: str, new_fact: str):
    conflicts = memory_engine.find_conflicts(user_id=user_id, fact=new_fact)
    for stale_fact_id in conflicts:
        memory_engine.deprecate(stale_fact_id, reason="superseded_by_newer_statement")
        
    memory_engine.add(user_id=user_id, text=new_fact, timestamp=time.time())</code></pre>
    `
  }
];

const profileConfigs = {
  Recruiter: {
    avatarColor: 'linear-gradient(145deg,#168bd1,#174f8b)',
    tagline: '<b>Top Candidate</b> · 98% Match for AI & Full-Stack Roles',
    description: 'Co-founder and AI engineer specializing in latency-critical voice systems, medical diagnostic reporting, and production RAG pipelines built to scale outside the demo.',
    primaryBtn: { text:'Download Resume', icon:'file-down', href:files.resume, external:true },
    secondaryBtn: { text:'View Career Episodes', icon:'history', href:routes.experience },
    maturity: 'HIRE 2026',
    topPicksTitle: `Today's Top Picks for Recruiters`,
    pCardOrder: ['voice', 'design-archive', 'collabboard', 'multimodal', 'analyst', 'memory', 'clinical', 'rag'],
    railOrder: ['picks', 'continue', 'ranked', 'skills']
  },
  Developer: {
    avatarColor: 'linear-gradient(145deg,#b94bd0,#522069)',
    tagline: '<b>Top 70</b> on Codeforces in Pakistan · Framework-Free AI Architect',
    description: 'Specializing in framework-free RAG with ChromaDB, sub-750ms raw audio telephony pipelines, persistent graph memory, and self-correcting agent execution loops.',
    primaryBtn: { text:'GitHub Profile', icon:'github', href:links.github, external:true },
    secondaryBtn: { text:'Explore Architecture', icon:'code-xml', href:routes.projects },
    maturity: 'DEV 2026',
    topPicksTitle: `Trending in Open-Source & Architecture`,
    pCardOrder: ['rag', 'design-archive', 'voice', 'collabboard', 'multimodal', 'analyst', 'memory', 'clinical'],
    railOrder: ['picks', 'ranked', 'skills', 'continue']
  },
  Client: {
    avatarColor: 'linear-gradient(145deg,#00a98f,#14534d)',
    tagline: '<b>Commercial AI Systems</b> · High-ROI Deployed Software',
    description: 'Delivering dependable, commercial-grade AI applications for enterprises and startups — from real-time telephony voice agents to automated clinical reporting.',
    primaryBtn: { text:`Let's Build Together`, icon:'send', href:routes.contact },
    secondaryBtn: { text:'View Live Demos', icon:'external-link', href:routes.projects },
    maturity: 'PROD 2026',
    topPicksTitle: `Ready-to-Deploy Solutions & Demos`,
    pCardOrder: ['collabboard', 'design-archive', 'voice', 'analyst', 'multimodal', 'clinical', 'memory', 'rag'],
    railOrder: ['picks', 'ranked', 'continue', 'skills']
  },
  Explorer: {
    avatarColor: 'linear-gradient(145deg,#ff8b24,#9b4007)',
    tagline: '<b>Top 70</b> in Pakistan on Codeforces · AI Systems Engineer',
    description: 'AI engineer and co-founder building production-grade voice agents, retrieval systems, and intelligent workflows that hold up outside the demo.',
    primaryBtn: { text:'Resume', icon:'file-down', href:files.resume, external:true },
    secondaryBtn: { text:'More Info', icon:'circle-alert', href:routes.about },
    maturity: 'AI 2026',
    topPicksTitle: `Today's Top Picks for Explorer`,
    pCardOrder: ['voice', 'design-archive', 'collabboard', 'multimodal', 'analyst', 'memory', 'clinical', 'rag'],
    railOrder: ['picks', 'ranked', 'continue', 'skills']
  }
};

let soundEnabled = localStorage.getItem('az-sound') !== 'false';
try { localStorage.removeItem('az-profile'); } catch(e) {}
const getSavedProfile = () => sessionStorage.getItem('az-profile');
const setProfile = name => {
  if (!name) return;
  sessionStorage.setItem('az-profile', name);
};
const clearProfile = () => {
  sessionStorage.removeItem('az-profile');
  try { localStorage.removeItem('az-profile'); } catch(e) {}
};
const getActiveProfile = () => {
  const forcedProfile = new URLSearchParams(location.search).get('profile');
  if (forcedProfile && profileConfigs[forcedProfile]) {
    setProfile(forcedProfile);
    return forcedProfile;
  }
  return getSavedProfile() || 'Recruiter';
};
const hasSelectedProfile = () => {
  const forcedProfile = new URLSearchParams(location.search).get('profile');
  if (forcedProfile && profileConfigs[forcedProfile]) return true;
  return !!getSavedProfile();
};
const pageName = document.body.dataset.page || '';

function dismissCardFocus(){
  $$('.tv-focus').forEach(el => el.classList.remove('tv-focus'));
  $$('.title-card.card-open').forEach(el => el.classList.remove('card-open'));
  if (document.activeElement && (document.activeElement.classList?.contains('title-card') || document.activeElement.classList?.contains('continue-card') || document.activeElement.classList?.contains('deck-card') || document.activeElement.closest?.('.details-modal') || document.activeElement.closest?.('.article-reader-modal') || document.activeElement.closest?.('.cert-modal-dialog'))) {
    document.activeElement.blur();
  }
}

const nav = active => {
  const prof = getActiveProfile();
  const cfg = profileConfigs[prof] || profileConfigs.Recruiter;
  return `<header class="netflix-nav">
    <a href="${routes.home}" class="nav-logo" aria-label="Abdullah Zafar home"><img src="${files.logo}" alt="AZ"></a>
    <nav>
      <a class="${active==='home'?'active':''}" href="${routes.home}">Home</a>
      <a class="${active==='projects'?'active':''}" href="${routes.projects}">Projects</a>
      <a class="${active==='experience'?'active':''}" href="${routes.experience}">Experience</a>
      <a class="${active==='about'?'active':''}" href="${routes.about}">About</a>
      <a class="${active==='blog'?'active':''}" href="${routes.blog}">Blog</a>
      <a class="${active==='contact'?'active':''}" href="${routes.contact}">Contact</a>
    </nav>
    <div class="nav-tools">
      <div class="search-wrapper">
        <div class="search-box">
          <button class="nav-tool search-toggle" type="button" aria-label="Search" title="Search (Press / or S)"><i data-lucide="search"></i></button>
          <input id="search-input" name="q" aria-label="Search projects, skills, articles" placeholder="Titles, skills, projects (e.g. voice, python, rag)" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-dropdown">
          <button class="search-close" type="button" aria-label="Clear search" title="Clear search"><i data-lucide="x"></i></button>
        </div>
        <div class="search-dropdown" id="search-dropdown" role="listbox" aria-label="Search suggestions" hidden></div>
      </div>
      <div class="notification-wrapper">
        <button class="nav-tool notif-toggle" aria-label="Notifications" title="Recent Updates">
          <i data-lucide="bell"></i><b></b>
        </button>
        <div class="notification-dropdown" id="notif-dropdown">
          <div class="notif-header">
            <strong>Notifications</strong>
            <span>${notifications.length} New</span>
          </div>
          <div class="notif-list">
            ${notifications.map(n => `
              <div class="notif-item">
                <div class="notif-icon"><i data-lucide="${n.icon}"></i></div>
                <div class="notif-content">
                  <b>${n.title}</b>
                  <p>${n.desc}</p>
                  <small>${n.time}</small>
                </div>
              </div>
            `).join('')}
          </div>
          <a href="${routes.projects}" class="notif-footer">View Pinned Releases <i data-lucide="chevron-right"></i></a>
        </div>
      </div>
      <button class="profile-menu" title="Switch Profile (Current: ${prof})" aria-label="Change profile">
        <span class="nav-avatar">
          <img src="${profileMemes[prof] || profileMemes.Recruiter}" alt="${prof}">
        </span>
        <i data-lucide="chevron-down"></i>
      </button>
      <button class="mobile-toggle" aria-label="Open menu"><i data-lucide="menu"></i></button>
    </div>
  </header>
  <aside class="mobile-drawer">
    <button class="drawer-close"><i data-lucide="x"></i></button>
    <img src="${files.logo}" alt="AZ">
    <a href="${routes.home}">Home</a>
    <a href="${routes.projects}">Projects</a>
    <a href="${routes.experience}">Experience</a>
    <a href="${routes.about}">About</a>
    <a href="${routes.blog}">Blog</a>
    <a href="${routes.contact}">Contact</a>
    <button class="profile-menu mobile-profile-item" style="background:none;border:none;border-bottom:1px solid #222736;padding:13px 0;display:flex;align-items:center;gap:12px;color:var(--text-main);font-size:1.15rem;font-weight:600;cursor:pointer;width:100%;text-align:left;">
      <span class="nav-avatar" style="width:28px;height:28px;border-radius:4px;overflow:hidden;display:inline-flex;">
        <img src="${profileMemes[prof] || profileMemes.Recruiter}" alt="${prof}" style="width:100%;height:100%;object-fit:cover;">
      </span>
      <span>Switch Profile (${prof})</span>
    </button>
  </aside>`;
};

const footer = () => `<footer class="eledra-footer">
  <div class="eledra-container">
    <div class="eledra-top-nav">
      <div class="eledra-col">
        <h4 class="eledra-col-title">NAVIGATION</h4>
        <div class="eledra-links-row">
          <a href="${routes.projects}">PROJECTS</a>
          <a href="${routes.experience}">EXPERIENCE</a>
          <a href="${routes.about}">ABOUT</a>
          <a href="${routes.blog}">BLOG</a>
          <a href="${routes.contact}">CONTACT</a>
        </div>
      </div>

      <div class="eledra-col">
        <h4 class="eledra-col-title">CONNECT</h4>
        <div class="eledra-links-row">
          <a href="${files.resume}" target="_blank" rel="noopener noreferrer">RESUME</a>
          <a href="${links.github}" target="_blank" rel="noopener noreferrer">GITHUB</a>
          <a href="${links.linkedin}" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href="${links.email}">EMAIL</a>
        </div>
      </div>
    </div>

    <div class="eledra-mega-wordmark-wrap" id="footer-easter-egg" title="Play next episode">
      <div class="eledra-ambient-glow"></div>
      <button class="eledra-next-btn" id="footer-next-btn" type="button" aria-label="Play next episode" title="Play next episode">
        <i data-lucide="play"></i>
      </button>
      <h2 class="eledra-mega-wordmark" id="footer-wordmark">LET’S BUILD SOMETHING.</h2>
    </div>
  </div>
</footer>`;

const card = (p, rank=false) => `<article tabindex="0" class="title-card" data-project="${p.id}" data-search="${p.title.toLowerCase()} ${p.stack.join(' ').toLowerCase()}">
  ${rank?`<span class="top-number">${p.rank}</span>`:''}
  <div class="card-poster">
    <img src="${p.image}" alt="${p.title} interface" loading="lazy" decoding="async" draggable="false">
    <span class="card-title">${p.short}</span>
  </div>
  <div class="card-hover">
    <div class="hover-actions">
      ${p.hasCollection
        ? `<button data-info="${p.id}" aria-label="Explore ${p.short}" title="Explore 73 Designs"><i data-lucide="play"></i></button>`
        : `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="Open repository" title="View Code on GitHub"><i data-lucide="play"></i></a>`}
      <button data-info="${p.id}" aria-label="More information" title="Open Project Details"><i data-lucide="info"></i></button>
      ${p.demo?`<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="round secondary" aria-label="${p.demoLabel || 'Launch Demo'}" title="${p.demoLabel || 'Launch Demo'}"><i data-lucide="${p.demoIcon || 'external-link'}"></i></a>`:''}
      <span></span>
      <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="round secondary" aria-label="GitHub" title="Open Repository on GitHub"><i data-lucide="github"></i></a>
    </div>
  </div>
</article>`;

const listCard = p => `<article class="list-item-card" data-project="${p.id}" data-search="${p.title.toLowerCase()} ${p.stack.join(' ').toLowerCase()}">
  <div class="list-card-thumb" onclick="openDetails('${p.id}')">
    <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async">
  </div>
  <div class="list-card-info">
    <div class="list-card-header">
      <h3>${p.title}</h3>
      <span class="list-match">${p.match} Match</span>
      <span class="list-year">${p.year}</span>
      <span class="list-rating">${p.rating}</span>
    </div>
    <p class="list-desc">${p.desc}</p>
    <div class="list-stack">
      ${p.stack.map(s => `<span>${s}</span>`).join('')}
    </div>
  </div>
  <div class="list-card-actions">
    <button class="play-btn" onclick="openDetails('${p.id}')"><i data-lucide="info"></i> Details</button>
    <a href="${p.repo}" target="_blank" class="info-btn"><i data-lucide="github"></i> Code</a>
    ${p.demo ? `<a href="${p.demo}" target="_blank" class="demo-btn"><i data-lucide="${p.demoIcon || 'external-link'}"></i> ${p.demoLabel || 'Live Demo'}</a>` : ''}
  </div>
</article>`;

const projectCatalogCard = p => `<article tabindex="0" class="project-catalog-card" data-project="${p.id}" data-search="${p.title.toLowerCase()} ${p.stack.join(' ').toLowerCase()} ${p.desc.toLowerCase()}">
  <div class="pcard-preview" onclick="openDetails('${p.id}')">
    <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async">
    <div class="pcard-preview-gradient"></div>
    <span class="pcard-teaser-pill">${p.runtime}</span>
  </div>

  <div class="pcard-body">
    <div class="pcard-kicker">
      <span class="pcard-index">${String(p.rank).padStart(2,'0')}</span>
      <span>${p.short}</span>
      <span>${p.year}</span>
    </div>
    <h3 class="pcard-title" onclick="openDetails('${p.id}')">${p.title}</h3>
    <p class="pcard-desc">${p.desc}</p>
    <div class="pcard-stack">
      ${p.stack.map(s => `<span>${s}</span>`).join('')}
    </div>
    <div class="pcard-actions">
      <button class="pcard-link pcard-link-primary" onclick="openDetails('${p.id}')">
        View details <i data-lucide="arrow-right"></i>
      </button>
      <a href="${p.repo}" target="_blank" class="pcard-link" title="View source on GitHub">
        GitHub <i data-lucide="arrow-up-right"></i>
      </a>
      ${p.demo ? `<a href="${p.demo}" target="_blank" class="pcard-link" title="${p.demoLabel || 'Open live demo'}">${p.demoLabel || 'Live demo'} <i data-lucide="${p.demoIcon || 'arrow-up-right'}"></i></a>` : ''}
    </div>
  </div>
</article>`;

const deckMeta = {
  voice: {
    plateTone: 'crimson',
    deckTitle: 'Voice AI',
    deckSub: 'Full-duplex telephony',
    deckStat: '<750ms',
    deckStatLabel: 'Response latency'
  },
  clinical: {
    plateTone: 'teal',
    deckTitle: 'Clinical Reporter',
    deckSub: 'Medical scans to reports',
    deckStat: '99.4%',
    deckStatLabel: 'Validated accuracy'
  },
  analyst: {
    plateTone: 'brass',
    deckTitle: 'LLM Data Analyst',
    deckSub: 'Self-fixing Pandas REPL',
    deckStat: '91%',
    deckStatLabel: 'Self-fix rate'
  },
  'design-archive': {
    plateTone: 'parchment',
    deckTitle: 'Design Archive',
    deckSub: 'Editorial UI studies',
    deckStat: '73',
    deckStatLabel: 'Standalone builds'
  },
  collabboard: {
    plateTone: 'obsidian',
    deckTitle: 'CollabBoard',
    deckSub: 'Realtime Kanban sync',
    deckStat: 'Live sync',
    deckStatLabel: 'Supabase WS'
  },
  rag: {
    plateTone: 'sage',
    deckTitle: 'Native RAG Engine',
    deckSub: 'Grounded OCR retrieval',
    deckStat: '42ms',
    deckStatLabel: 'Vector lookup'
  },
  multimodal: {
    plateTone: 'indigo',
    deckTitle: 'Multimodal Agent',
    deckSub: 'Search, audio & Gemini',
    deckStat: '3-stage',
    deckStatLabel: 'Tool pipeline'
  },
  memory: {
    plateTone: 'espresso',
    deckTitle: 'Mem0 Engine',
    deckSub: 'Persistent fact graph',
    deckStat: 'Graph',
    deckStatLabel: 'Qdrant memory'
  }
};

const plateDiagrams = {
  voice: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.18"/>
    <rect x="22" y="20" width="76" height="18" rx="9" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.22"/>
    <circle cx="32" cy="29" r="2.6" fill="currentColor"/>
    <text x="40" y="32" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.86">TWILIO WS</text>
    <text x="236" y="32" text-anchor="end" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.58">8kHz PCM</text>
    <line x1="22" y1="74" x2="238" y2="74" stroke="currentColor" stroke-opacity="0.14"/>
    <g class="plate-bob" fill="currentColor">
      <rect x="28" y="68" width="3.5" height="12" rx="1.75" fill-opacity="0.35"/>
      <rect x="37" y="61" width="3.5" height="26" rx="1.75" fill-opacity="0.5"/>
      <rect x="46" y="55" width="3.5" height="38" rx="1.75" fill-opacity="0.65"/>
      <rect x="55" y="46" width="3.5" height="56" rx="1.75" fill-opacity="0.88"/>
      <rect x="64" y="58" width="3.5" height="32" rx="1.75" fill-opacity="0.6"/>
      <rect x="73" y="49" width="3.5" height="50" rx="1.75" fill-opacity="0.82"/>
      <rect x="82" y="64" width="3.5" height="20" rx="1.75" fill-opacity="0.45"/>
      <rect x="91" y="52" width="3.5" height="44" rx="1.75" fill-opacity="0.72"/>
      <rect x="100" y="66" width="3.5" height="16" rx="1.75" fill-opacity="0.38"/>
      <rect x="109" y="70" width="3.5" height="8" rx="1.75" fill-opacity="0.28"/>
      <rect x="126" y="65" width="3.5" height="18" rx="1.75" fill-opacity="0.48"/>
      <rect x="135" y="54" width="3.5" height="40" rx="1.75" fill-opacity="0.76"/>
      <rect x="144" y="44" width="3.5" height="60" rx="1.75"/>
      <rect x="153" y="50" width="3.5" height="48" rx="1.75" fill-opacity="0.9"/>
      <rect x="162" y="59" width="3.5" height="30" rx="1.75" fill-opacity="0.65"/>
      <rect x="171" y="48" width="3.5" height="52" rx="1.75" fill-opacity="0.88"/>
      <rect x="180" y="56" width="3.5" height="36" rx="1.75" fill-opacity="0.7"/>
      <rect x="189" y="62" width="3.5" height="24" rx="1.75" fill-opacity="0.54"/>
      <rect x="198" y="53" width="3.5" height="42" rx="1.75" fill-opacity="0.78"/>
      <rect x="207" y="63" width="3.5" height="22" rx="1.75" fill-opacity="0.5"/>
      <rect x="216" y="67" width="3.5" height="14" rx="1.75" fill-opacity="0.38"/>
      <rect x="225" y="70" width="3.5" height="8" rx="1.75" fill-opacity="0.28"/>
    </g>
    <line class="plate-dash" x1="118" y1="42" x2="118" y2="108" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5 3" stroke-opacity="0.7"/>
    <text x="28" y="113" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="7.5" opacity="0.55">STT IN</text>
    <text x="124" y="113" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="7.5" opacity="0.88">GROQ &lt;750ms</text>
  </svg>`,

  clinical: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="114" height="112" rx="11" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.2"/>
    <circle cx="69" cy="66" r="38" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="2 3"/>
    <circle cx="69" cy="66" r="25" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.45"/>
    <line x1="69" y1="22" x2="69" y2="35" stroke="currentColor" stroke-opacity="0.35"/>
    <line x1="69" y1="97" x2="69" y2="110" stroke="currentColor" stroke-opacity="0.35"/>
    <line x1="25" y1="66" x2="38" y2="66" stroke="currentColor" stroke-opacity="0.35"/>
    <line x1="100" y1="66" x2="113" y2="66" stroke="currentColor" stroke-opacity="0.35"/>
    <g class="plate-bob">
      <path d="M57 52h-7v7M81 52h7v7M57 80h-7v-7M81 80h7v-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="69" cy="66" r="6" fill="currentColor"/>
    </g>
    <text x="20" y="24" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="7.5" opacity="0.6">DICOM</text>
    <rect x="134" y="10" width="114" height="112" rx="11" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.2"/>
    <text x="145" y="27" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.72">FINDINGS</text>
    <line x1="145" y1="36" x2="236" y2="36" stroke="currentColor" stroke-opacity="0.16"/>
    <rect x="145" y="45" width="84" height="6" rx="3" fill="currentColor" fill-opacity="0.72"/>
    <rect x="145" y="57" width="66" height="5" rx="2.5" fill="currentColor" fill-opacity="0.32"/>
    <rect x="145" y="68" width="76" height="5" rx="2.5" fill="currentColor" fill-opacity="0.32"/>
    <rect x="145" y="79" width="54" height="5" rx="2.5" fill="currentColor" fill-opacity="0.24"/>
    <rect x="145" y="96" width="91" height="17" rx="5" fill="currentColor"/>
    <path d="M153 104.5l2.5 2.5 5-5" stroke="var(--plate-bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="166" y="107.5" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600">VALIDATED</text>
  </svg>`,

  analyst: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22"/>
    <rect x="22" y="20" width="142" height="18" rx="5" fill="currentColor" fill-opacity="0.12"/>
    <text x="30" y="32" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.88">&gt; df.groupby("region")</text>
    <rect x="172" y="20" width="66" height="18" rx="9" fill="currentColor"/>
    <text x="205" y="32" text-anchor="middle" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="600">AUTO-FIX</text>
    <line x1="24" y1="104" x2="236" y2="104" stroke="currentColor" stroke-opacity="0.24"/>
    <line x1="24" y1="76" x2="236" y2="76" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="2 3"/>
    <rect x="34" y="84" width="20" height="20" rx="3" fill="currentColor" fill-opacity="0.22"/>
    <rect x="66" y="72" width="20" height="32" rx="3" fill="currentColor" fill-opacity="0.32"/>
    <rect x="98" y="64" width="20" height="40" rx="3" fill="currentColor" fill-opacity="0.44"/>
    <rect x="130" y="54" width="20" height="50" rx="3" fill="currentColor" fill-opacity="0.62"/>
    <rect x="162" y="48" width="20" height="56" rx="3" fill="currentColor" fill-opacity="0.84"/>
    <rect x="194" y="44" width="20" height="60" rx="3" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-dasharray="2.5 2.5" stroke-opacity="0.6"/>
    <path d="M44 80 L76 68 L108 60 L140 50 L172 44" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="plate-dash" d="M172 44 L224 38" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3.5 3.5" stroke-linecap="round"/>
    <circle class="plate-bob" cx="172" cy="44" r="4.5" fill="currentColor"/>
  </svg>`,

  'design-archive': `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.2"/>
    <circle cx="25" cy="22" r="2.2" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="33" cy="22" r="2.2" fill="currentColor" fill-opacity="0.3"/>
    <circle cx="41" cy="22" r="2.2" fill="currentColor" fill-opacity="0.2"/>
    <text x="236" y="25" text-anchor="end" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.58">01 — 73</text>
    <line x1="12" y1="32" x2="248" y2="32" stroke="currentColor" stroke-opacity="0.14"/>
    <rect x="22" y="42" width="68" height="70" rx="7" fill="currentColor"/>
    <rect x="30" y="51" width="38" height="5" rx="2.5" fill="var(--plate-bg)"/>
    <rect x="30" y="60" width="26" height="3.5" rx="1.75" fill="var(--plate-bg)" fill-opacity="0.6"/>
    <circle cx="64" cy="90" r="14" stroke="var(--plate-bg)" stroke-width="1.4" stroke-opacity="0.55"/>
    <circle cx="64" cy="90" r="6" fill="var(--plate-bg)" fill-opacity="0.9"/>
    <g class="plate-bob">
      <rect x="98" y="42" width="68" height="70" rx="7" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.35"/>
      <text x="132" y="75" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="16" font-weight="600">Aa</text>
      <line x1="110" y1="87" x2="154" y2="87" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.72"/>
      <line x1="116" y1="96" x2="148" y2="96" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.38"/>
    </g>
    <rect x="174" y="42" width="64" height="44" rx="7" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.32"/>
    <rect x="182" y="50" width="22" height="28" rx="3" fill="currentColor" fill-opacity="0.68"/>
    <rect x="208" y="50" width="22" height="12" rx="3" fill="currentColor" fill-opacity="0.28"/>
    <rect x="208" y="66" width="22" height="12" rx="3" fill="currentColor" fill-opacity="0.18"/>
    <circle cx="186" cy="102" r="5" fill="currentColor"/>
    <circle cx="201" cy="102" r="5" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="216" cy="102" r="5" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.6"/>
  </svg>`,

  collabboard: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.18"/>
    <text x="24" y="26" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.72">WORKSPACE</text>
    <circle cx="212" cy="23" r="6" fill="currentColor" fill-opacity="0.22" stroke="var(--plate-bg)" stroke-width="1.2"/>
    <circle cx="222" cy="23" r="6" fill="currentColor" fill-opacity="0.48" stroke="var(--plate-bg)" stroke-width="1.2"/>
    <circle cx="232" cy="23" r="6" fill="currentColor" stroke="var(--plate-bg)" stroke-width="1.2"/>
    <line x1="12" y1="35" x2="248" y2="35" stroke="currentColor" stroke-opacity="0.14"/>
    <rect x="22" y="44" width="66" height="68" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
    <rect x="28" y="52" width="54" height="22" rx="4" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22"/>
    <line x1="34" y1="60" x2="68" y2="60" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.55"/>
    <line x1="34" y1="67" x2="54" y2="67" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.3"/>
    <rect x="28" y="80" width="54" height="22" rx="4" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.16"/>
    <rect x="97" y="44" width="66" height="68" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
    <g class="plate-bob">
      <rect x="103" y="52" width="54" height="30" rx="5" fill="currentColor"/>
      <line x1="110" y1="62" x2="146" y2="62" stroke="var(--plate-bg)" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="110" y1="70" x2="132" y2="70" stroke="var(--plate-bg)" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.65"/>
      <path d="M150 76l9 4-4 2-2 4-3-10z" fill="currentColor" stroke="var(--plate-bg)" stroke-width="1"/>
    </g>
    <rect x="172" y="44" width="66" height="68" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
    <rect x="178" y="52" width="54" height="22" rx="4" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22"/>
    <line x1="184" y1="60" x2="218" y2="60" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.55"/>
    <path class="plate-dash" d="M82 63c8 0 11 2 21 2" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2.5 2.5" stroke-opacity="0.72"/>
  </svg>`,

  rag: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.18"/>
    <rect x="22" y="22" width="64" height="22" rx="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.32"/>
    <line x1="30" y1="30" x2="66" y2="30" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.72"/>
    <line x1="30" y1="37" x2="54" y2="37" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.35"/>
    <rect x="22" y="55" width="64" height="22" rx="5" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.52"/>
    <line x1="30" y1="63" x2="74" y2="63" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.88"/>
    <line x1="30" y1="70" x2="58" y2="70" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.45"/>
    <rect x="22" y="88" width="64" height="22" rx="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.32"/>
    <line x1="30" y1="96" x2="62" y2="96" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.72"/>
    <line x1="30" y1="103" x2="50" y2="103" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.35"/>
    <path class="plate-dash" d="M86 33c20 0 22 33 56 33M86 66h56M86 99c20 0 22-33 56-33" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" stroke-opacity="0.55"/>
    <circle cx="114" cy="48" r="2.5" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="114" cy="66" r="3.5" fill="currentColor"/>
    <circle cx="114" cy="84" r="2.5" fill="currentColor" fill-opacity="0.45"/>
    <g class="plate-bob">
      <rect x="146" y="34" width="90" height="64" rx="10" fill="currentColor"/>
      <line x1="158" y1="50" x2="216" y2="50" stroke="var(--plate-bg)" stroke-width="2" stroke-linecap="round"/>
      <line x1="158" y1="60" x2="224" y2="60" stroke="var(--plate-bg)" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.72"/>
      <line x1="158" y1="70" x2="196" y2="70" stroke="var(--plate-bg)" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.72"/>
      <rect x="158" y="80" width="22" height="11" rx="3" fill="var(--plate-bg)" fill-opacity="0.22"/>
      <text x="169" y="88" text-anchor="middle" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="600">[1]</text>
      <rect x="184" y="80" width="22" height="11" rx="3" fill="var(--plate-bg)" fill-opacity="0.22"/>
      <text x="195" y="88" text-anchor="middle" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="600">[2]</text>
    </g>
  </svg>`,

  multimodal: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.18"/>
    <rect x="24" y="22" width="84" height="28" rx="7" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.28"/>
    <text x="34" y="39" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" opacity="0.88">01 SERPAPI</text>
    <rect x="24" y="82" width="84" height="28" rx="7" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.28"/>
    <text x="34" y="99" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" opacity="0.88">02 YT-AUDIO</text>
    <path class="plate-dash" d="M108 36c20 0 18 30 38 30M108 96c20 0 18-30 38-30" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" stroke-opacity="0.62"/>
    <g class="plate-bob">
      <rect x="148" y="36" width="88" height="60" rx="10" fill="currentColor"/>
      <text x="160" y="54" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">GEMINI 2.5</text>
      <line x1="160" y1="65" x2="222" y2="65" stroke="var(--plate-bg)" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.82"/>
      <line x1="160" y1="74" x2="210" y2="74" stroke="var(--plate-bg)" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6"/>
      <line x1="160" y1="83" x2="196" y2="83" stroke="var(--plate-bg)" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.45"/>
    </g>
  </svg>`,

  memory: `<svg viewBox="0 0 260 132" fill="none" aria-hidden="true">
    <rect x="12" y="10" width="236" height="112" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.18"/>
    <circle cx="130" cy="66" r="44" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="2 4"/>
    <path class="plate-dash" d="M62 34L130 66M198 34L130 66M62 98L130 66M198 98L130 66" stroke="currentColor" stroke-width="1.25" stroke-dasharray="3 3" stroke-opacity="0.52"/>
    <rect x="24" y="22" width="60" height="22" rx="11" fill="var(--plate-bg)" stroke="currentColor" stroke-opacity="0.48"/>
    <text x="54" y="36" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" opacity="0.88">FACTS</text>
    <rect x="176" y="22" width="60" height="22" rx="11" fill="var(--plate-bg)" stroke="currentColor" stroke-opacity="0.48"/>
    <text x="206" y="36" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" opacity="0.88">QDRANT</text>
    <rect x="22" y="88" width="66" height="22" rx="11" fill="var(--plate-bg)" stroke="currentColor" stroke-opacity="0.34" stroke-dasharray="2.5 2.5"/>
    <text x="55" y="102" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" opacity="0.62">OVERRIDE</text>
    <rect x="174" y="88" width="64" height="22" rx="11" fill="var(--plate-bg)" stroke="currentColor" stroke-opacity="0.48"/>
    <text x="206" y="102" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" opacity="0.88">CONTEXT</text>
    <g class="plate-bob">
      <circle cx="130" cy="66" r="20" fill="currentColor"/>
      <text x="130" y="69" text-anchor="middle" fill="var(--plate-bg)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">MEM0</text>
    </g>
  </svg>`
};

const deckCard = (p, index) => {
  const meta = deckMeta[p.id] || {
    plateTone: 'obsidian',
    deckTitle: p.title,
    deckSub: p.short,
    deckStat: p.runtime,
    deckStatLabel: 'Benchmark'
  };
  const diagram = plateDiagrams[p.id] || plateDiagrams.memory;

  return `<article tabindex="0" role="button" aria-label="${meta.deckTitle} — ${meta.deckSub}. Open project details" class="deck-card plate-card plate-tone--${meta.plateTone}" data-project="${p.id}" data-index="${index}" data-search="${p.title.toLowerCase()} ${p.stack.join(' ').toLowerCase()} ${p.desc.toLowerCase()}">
    <span class="plate-arrow" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    </span>

    <div class="plate-diagram">
      ${diagram}
    </div>

    <div class="plate-copy">
      <h3 class="plate-title">${meta.deckTitle}</h3>
      <p class="plate-sub">${meta.deckSub}</p>
    </div>

    <div class="plate-metric-row">
      <span class="plate-stat">${meta.deckStat}</span>
      <span class="plate-stat-label">${meta.deckStatLabel}</span>
    </div>
  </article>`;
};

const renderDeckView = items => `<div class="plate-grid-wrap">
  <div class="plate-grid" id="fanned-deck-track">
    ${items.map((p, i) => deckCard(p, i)).join('')}
  </div>
</div>`;

function bindDeckInteractions() {
  const track = document.getElementById('fanned-deck-track');
  if (!track) return;

  const cards = track.querySelectorAll('.deck-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const id = card.getAttribute('data-project');
      if (id) openDetails(id);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = card.getAttribute('data-project');
        if (id) openDetails(id);
      }
    });
  });
}

const rail = (title, items, klass='') => `<section class="rail-section ${klass} reveal" data-rail-group="rail">
  <div class="rail-heading">
    <h2>${title}</h2>
    <a href="${routes.projects}">Explore All <i data-lucide="chevron-right"></i></a>
  </div>
  <div class="rail-shell">
    <button class="rail-arrow prev" aria-label="Scroll left"><i data-lucide="chevron-left"></i></button>
    <div class="title-rail">${items.join('')}</div>
    <button class="rail-arrow next" aria-label="Scroll right"><i data-lucide="chevron-right"></i></button>
  </div>
</section>`;

function profileGate(){
  return `<section class="profiles-screen" id="profiles">
    <a href="${routes.home}" class="profiles-logo"><img src="${files.logo}" alt="AZ" decoding="async"></a>
    <button class="profile-sound-status" id="sound-toggle" aria-label="Toggle Sound">
      <i data-lucide="${soundEnabled?'volume-2':'volume-x'}"></i> Sound ${soundEnabled?'on':'off'}
    </button>
    <div class="profiles-content">
      <h1>Who's watching?</h1>
      <div class="profiles-list">
        <button class="viewer" data-profile="Recruiter">
          <span class="viewer-art recruiter">
            <img src="${profileMemes.Recruiter}" alt="Recruiter" class="viewer-img" decoding="async" fetchpriority="high">
          </span>
          <b>Recruiter</b>
        </button>
        <button class="viewer" data-profile="Client">
          <span class="viewer-art client">
            <img src="${profileMemes.Client}" alt="Client" class="viewer-img" decoding="async" fetchpriority="high">
          </span>
          <b>Client</b>
        </button>
        <button class="viewer" data-profile="Developer">
          <span class="viewer-art developer">
            <img src="${profileMemes.Developer}" alt="Developer" class="viewer-img" decoding="async" fetchpriority="high">
          </span>
          <b>Developer</b>
        </button>
        <button class="viewer" data-profile="Explorer">
          <span class="viewer-art explorer">
            <img src="${profileMemes.Explorer}" alt="Explorer" class="viewer-img" decoding="async" fetchpriority="high">
          </span>
          <b>Explorer</b>
        </button>
      </div>
      <button class="manage-profiles">MANAGE PROFILES</button>
    </div>
    <div class="profile-transition-logo"><img src="${files.logo}" alt=""></div>
  </section>`;
}

function tvRemoteHint(){
  return '';
}

function getSortedProjectsForProfile(orderIds){
  const map = new Map(projects.map(p => [p.id, p]));
  const ordered = orderIds.map(id => map.get(id)).filter(Boolean);
  projects.forEach(p => { if(!ordered.includes(p)) ordered.push(p); });
  return ordered;
}

function renderBrowseRails(prof){
  const cfg = profileConfigs[prof] || profileConfigs.Recruiter;
  const orderedProjects = getSortedProjectsForProfile(cfg.pCardOrder);
  let skills = [['python','Python'],['fastapi','FastAPI'],['docker','Docker'],['postgresql','PostgreSQL'],['github','GitHub'],['linux','Linux'],['javascript','JavaScript'],['pandas','Pandas']];

  const railsMap = {
    picks: rail(cfg.topPicksTitle, orderedProjects.map(p=>card(p))),
    ranked: rail(`Top ${projects.length} in Abdullah Zafar Today`, projects.map(p=>card(p,true)), 'ranked-rail'),
    continue: rail(`Continue Watching for ${prof}s`, [
      experienceCard('01','Co-Founder & Lead AI Engineer','Eledra Labs','Jun 2026 — Present','76'),
      experienceCard('02','AI & Automation Intern','Spiral Lab','Jul 2026 — Sep 2026','100'),
      experienceCard('03','AI Engineering Intern','Bricklix','Mar 2026 — May 2026','100'),
      experienceCard('04','B.S. Computer Science','NASTP Institute of IT','2025 — 2029','30')
    ], 'continue-rail'),
    skills: `<section class="rail-section skill-rail reveal" data-rail-group="skills">
      <div class="rail-heading">
        <h2>Because you explored AI Engineering</h2>
        <a href="${routes.experience}">See Skills <i data-lucide="chevron-right"></i></a>
      </div>
      <div class="skills-marquee-container">
        <div class="skills-marquee-track">
          ${[...skills, ...skills, ...skills, ...skills].map(([l,n])=>`<a href="${routes.experience}" tabindex="0" class="skill-tile"><img src="assets/icons/${l}.svg" alt="${n} logo"><span>${n}</span></a>`).join('')}
        </div>
      </div>
    </section>`
  };

  return cfg.railOrder.map(key => railsMap[key]).join('');
}

function home(){
  const prof = getActiveProfile();
  const cfg = profileConfigs[prof] || profileConfigs.Recruiter;
  const showGate = !hasSelectedProfile();

  return `${showGate ? profileGate() : ''}
  ${nav('home')}
  <main class="browse-page">
    <section class="billboard hero-waiting" id="hero-billboard">
      <div class="billboard-bg"></div>
      <div class="billboard-copy">
        <p class="original"><span>A</span> SERIES · PROFILE: <em id="profile-pill">${prof.toUpperCase()}</em></p>
        <h1><span class="hero-line-mask"><span class="hero-line">ABDULLAH</span></span><span class="hero-line-mask"><span class="hero-line"><em>ZAFAR</em></span></span></h1>
        <p class="billboard-ranking" id="billboard-ranking-text">${cfg.tagline}</p>
        <p class="billboard-description" id="billboard-desc-text">${cfg.description}</p>
        <div class="billboard-buttons" id="billboard-buttons-container">
          <a href="${cfg.primaryBtn.href}" ${cfg.primaryBtn.external?'target="_blank"':''} class="play-btn" tabindex="0">
            <i data-lucide="${cfg.primaryBtn.icon}"></i> ${cfg.primaryBtn.text}
          </a>
          <a href="${cfg.secondaryBtn.href}" class="info-btn" tabindex="0">
            <i data-lucide="${cfg.secondaryBtn.icon}"></i> ${cfg.secondaryBtn.text}
          </a>
        </div>
      </div>
      <div class="maturity" id="maturity-badge">
        <i data-lucide="volume-2"></i>
        <span>${cfg.maturity}</span>
      </div>
    </section>
    <div class="browse-rails" id="browse-rails-container">
      ${renderBrowseRails(prof)}
    </div>
  </main>
  ${tvRemoteHint()}
  ${footer()}
  ${modal()}`;
}

function experienceCard(n,title,company,date,progress){
  const barDelay = 180 + Math.max(0, Number(n) - 1) * 110;
  return `<a href="${routes.experience}" class="continue-card" tabindex="0">
    <span class="episode-number">${n}</span>
    <div>
      <b>${title}</b>
      <p>${company} · ${date}</p>
      <i><em style="width:${progress}%;--bar-delay:${barDelay}ms"></em></i>
    </div>
    <span class="episode-play"><i data-lucide="play"></i></span>
  </a>`;
}

function modal(){
  return `<dialog class="details-modal" id="details-modal">
    <button class="modal-close" aria-label="Close"><i data-lucide="x"></i></button>
    <div class="modal-hero">
      <div class="modal-hero-copy">
        <p class="original"><span>A</span> ORIGINAL PROJECT</p>
        <h2></h2>
        <div class="modal-actions"></div>
      </div>
      <div class="modal-hero-media">
        <img alt="Project screenshot">
      </div>
    </div>
    <div class="modal-body">
      <div>
        <strong class="modal-match"></strong>
        <p class="modal-desc"></p>
      </div>
      <aside>
        <p><b>Technologies:</b> <span class="modal-stack"></span></p>
        <p><b>Creator:</b> Abdullah Zafar</p>
        <p><b>Genre:</b> <span class="modal-genre">AI Engineering</span></p>
      </aside>
    </div>
    <section class="modal-collection" id="modal-collection" hidden></section>
    <div class="study-lightbox" id="study-lightbox" hidden role="dialog" aria-modal="true" aria-label="Design study preview"></div>
  </dialog>`;
}

function projectsPage(){
  const viewMode = localStorage.getItem('az-projects-view') || 'deck';
  return `${nav('projects')}
  <main class="sub-page">
    <section class="page-billboard projects-billboard">
      <div>
        <p class="original"><span>A</span> COLLECTION · PRODUCTION BUILDS</p>
        <h1>MY LIST</h1>
        <p>Production-grade AI systems, full-stack workspaces, and architectures. Every project opens directly to its source code and live interface.</p>
      </div>
    </section>
    <section class="catalog">
      <div class="catalog-head">
        <div class="catalog-title-group">
          <h2>Abdullah's Pinned Projects</h2>
        </div>
        <div class="catalog-actions-right">
          <div class="catalog-controls">
            <button class="${viewMode==='deck'?'active':''}" id="view-deck-btn" aria-label="Editorial plate cards view" title="Editorial Cards View"><i data-lucide="layers"></i></button>
            <button class="${viewMode==='grid'?'active':''}" id="view-grid-btn" aria-label="Grid view" title="Grid View"><i data-lucide="grid-3x3"></i></button>
            <button class="${viewMode==='list'?'active':''}" id="view-list-btn" aria-label="List view" title="List View"><i data-lucide="list"></i></button>
          </div>
        </div>
      </div>
      <div class="catalog-view-stage ${viewMode}-mode" id="catalog-container">
        ${viewMode === 'deck' ? renderDeckView(projects) : (viewMode === 'list' ? `<div class="project-grid list-mode">${projects.map(p=>listCard(p)).join('')}</div>` : `<div class="project-grid">${projects.map(p=>projectCatalogCard(p)).join('')}</div>`)}
      </div>
    </section>
  </main>
  ${tvRemoteHint()}
  ${footer()}
  ${modal()}`;
}

function experiencePage(){
  return `${nav('experience')}
  <main class="sub-page">
    <section class="page-billboard experience-billboard">
      <video class="billboard-video" autoplay loop muted playsinline preload="metadata" poster="assets/images/projects/background-image-for-experience.webp?v=41">
        <source src="assets/images/projects/VIDEO%20FOR%20EXPERIENCE%20BACKGROUND.webm" type="video/webm">
        <source src="assets/images/projects/VIDEO%20FOR%20EXPERIENCE%20BACKGROUND.mp4" type="video/mp4">
      </video>
      <div>
        <p class="original"><span>A</span> CAREER SERIES</p>
        <h1>EXPERIENCE</h1>
        <p>Four episodes. One trajectory: building dependable AI systems from Lahore for teams around the world.</p>
        <a href="${files.resume}" target="_blank" class="play-btn"><i data-lucide="file-down"></i> Download Resume</a>
      </div>
    </section>
    <section class="episodes">
      <div class="episodes-head">
        <h2>Episodes</h2>
        <span>Season 1</span>
      </div>
      ${episode('1','Co-Founder & Lead AI Engineer','Eledra Labs · Jun 2026 — Present','Co-founded a development agency and lead technical architecture for commercial multi-agent systems. Designed scalable backends, optimized processing loops, and owned the route from idea to production.','bot')}
      ${episode('2','AI & Automation Intern','Spiral Lab · Jul 2026 — Sep 2026','Completed extensive 3-month AI and Automation fellowship (Batch 3). Engineered autonomous multi-agent pipelines, automated tool-calling workflows, and production LLM integrations. Verified with official Certificate of Completion.','workflow',files.spiralCert,'Spiral Lab · Certificate of Completion','AI and Automation (Batch 3) · July 2026 to September 2026 · Issued by Muhammad Jawwad Hussain, CEO')}
      ${episode('3','AI Engineering Intern','Bricklix · Mar 2026 — May 2026','Built autonomous phone voice assistants using raw-audio processing and telephony APIs. Created LLM transformation paths and ran endpoint latency analysis to improve real-time response. Verified with official Certificate of Completion.','audio-lines',files.bricklixCert,'Bricklix · Certificate of Completion','Artificial Intelligence Internship · March 16, 2026 to May 16, 2026 · Issued by Anas Shahid, Managing Director')}
      ${episode('4','B.S. Computer Science','NASTP Institute of IT · 2025 — 2029','Building rigorous computer-science foundations alongside applied AI systems, competitive programming, and production engineering. Verified with official Admission Offer Letter.','graduation-cap',files.niitLetter,'NASTP Institute of Information Technology · Admission Offer Letter','BS Computer Science · Session Fall 2025 · Air University Constituent College')}
    </section>
    ${stackSection()}
  </main>
  ${footer()}
  ${certModal()}`;
}

function episode(n,title,meta,desc,icon,certUrl=null,certTitle=null,certSubtitle=null){
  const certBtnText = n === '4' ? 'View Offer Letter' : 'View Certificate';
  const delayMs = Math.max(0, (Number(n) - 1) * 55);
  return `<article class="episode reveal" style="--reveal-delay:${delayMs}ms" tabindex="0" ${certUrl ? `data-cert="${certUrl}" data-cert-title="${certTitle}" data-cert-subtitle="${certSubtitle || ''}"` : ''}>
    <span class="episode-index">${n}</span>
    <div class="episode-thumb">
      <i data-lucide="${icon}"></i>
      <span>${n}</span>
    </div>
    <div class="episode-content">
      <div class="episode-title-row">
        <h3>${title}</h3>
        ${certUrl ? `<button class="cert-badge-btn" type="button" onclick="event.stopPropagation(); openCertModal('${certUrl}', '${certTitle}', '${certSubtitle || ''}')" title="${certBtnText}"><i data-lucide="award"></i> ${certBtnText}</button>` : ''}
      </div>
      <b>${meta}</b>
      <p>${desc}</p>
    </div>
    <button aria-label="Play episode" onclick="${certUrl ? `event.stopPropagation(); openCertModal('${certUrl}', '${certTitle}', '${certSubtitle || ''}')` : ''}"><i data-lucide="play"></i></button>
  </article>`;
}

function certModal(){
  return `<dialog class="details-modal cert-modal" id="cert-modal">
    <button class="modal-close" aria-label="Close" onclick="closeCertModal()"><i data-lucide="x"></i></button>
    <div class="cert-modal-inner">
      <div class="cert-modal-header">
        <h2 id="cert-modal-title">Spiral Lab · Certificate of Completion</h2>
        <p id="cert-modal-subtitle">AI and Automation (Batch 3) · July 2026 to September 2026 · Issued by Muhammad Jawwad Hussain, CEO</p>
      </div>
      <div class="cert-modal-image-container">
        <img id="cert-modal-img" src="${files.spiralCert}" alt="Credential preview" loading="lazy">
      </div>
      <div class="cert-modal-actions">
        <a id="cert-modal-download" href="${files.spiralCert}" download="Abdullah-Zafar-Credential.png" class="play-btn">
          <i data-lucide="download"></i> Download Document
        </a>
        <a id="cert-modal-fullscreen" href="${files.spiralCert}" target="_blank" class="info-btn">
          <i data-lucide="external-link"></i> Full Resolution
        </a>
        <button class="info-btn" type="button" onclick="closeCertModal()"><i data-lucide="x"></i> Close</button>
      </div>
    </div>
  </dialog>`;
}

function stackSection(){
  let skills=[['python','Python'],['langchain','LangGraph'],['fastapi','FastAPI'],['docker','Docker'],['postgresql','PostgreSQL'],['qdrant','Qdrant'],['pandas','Pandas'],['linux','Linux'],['github','GitHub'],['javascript','JavaScript']];
  return `<section class="stack-section reveal">
    <h2>Cast & Technology</h2>
    <div>
      ${skills.map(([l,n], idx)=>`<span tabindex="0" style="--chip-delay:${idx * 45}ms"><img src="assets/icons/${l}.svg" alt="${n}">${n}</span>`).join('')}
    </div>
  </section>`;
}

function aboutPage(){
  return `${nav('about')}
  <main class="sub-page">
    <section class="about-hero">
      <div class="about-photo"><img src="${files.portrait}" alt="Abdullah Zafar" decoding="async" fetchpriority="high"></div>
      <div>
        <p class="original"><span>A</span> BIOGRAPHY</p>
        <h1>ABDULLAH<br>ZAFAR</h1>
        <p class="about-meta"><b>98% Match</b> 2026 · Lahore, Pakistan · AI Engineer</p>
        <p>I work where AI demos become reliable software: latency gets measured, outputs get validated, tools receive guardrails, and the system still has to work tomorrow.</p>
        <p>My focus spans real-time voice, retrieval, memory, healthcare workflows, and conversational data systems. The goal is consistent across all of them—make AI genuinely useful.</p>
        <div class="billboard-buttons">
          <a href="${files.resume}" target="_blank" class="play-btn"><i data-lucide="file-down"></i> Resume</a>
          <a target="_blank" href="${links.linkedin}" class="info-btn"><i data-lucide="linkedin"></i> LinkedIn</a>
        </div>
      </div>
    </section>
    <section class="achievement-row">
      <article class="reveal" style="--reveal-delay:0ms" tabindex="0">
        <span>01</span>
        <h2 data-count-to="70" data-count-prefix="National Rank #" data-count-suffix="">National Rank #70</h2>
        <p>Ranked 70th in Pakistan among thousands of Codeforces competitors.</p>
      </article>
      <article class="reveal" style="--reveal-delay:95ms" tabindex="0">
        <span>02</span>
        <h2 data-count-to="100" data-count-prefix="" data-count-suffix="+ Day Streak">100+ Day Streak</h2>
        <p>Maintained a daily competitive-programming challenge streak.</p>
      </article>
      <article class="reveal" style="--reveal-delay:190ms" tabindex="0">
        <span>03</span>
        <h2 data-count-to="${projects.length}" data-count-prefix="" data-count-suffix=" Pinned Builds">${projects.length} Pinned Builds</h2>
        <p>A portfolio spanning real-time voice, web design systems, collaborative workspaces, RAG, multimodal agents, memory, health, and data.</p>
      </article>
    </section>
  </main>
  ${footer()}`;
}

function contactPage(){
  return `${nav('contact')}
  <main class="sub-page contact-page">
    <section class="contact-title">
      <p class="original"><span>A</span> DIRECT LINE</p>
      <h1>LET'S MAKE<br>SOMETHING <em>WORTH WATCHING.</em></h1>
      <p>Hiring for an AI role or building a serious AI product? Send the brief.</p>
    </section>
    <section class="contact-layout">
      <form id="contact-form" class="reveal" style="--reveal-delay:0ms">
        <input type="checkbox" name="botcheck" tabindex="-1" class="honeypot-field" aria-hidden="true">
        <div class="field-row">
          <label>Name<input required name="name" autocomplete="name" placeholder="Your name"></label>
          <label>Email<input required type="email" name="email" autocomplete="email" placeholder="you@company.com"></label>
        </div>
        <label>I'm reaching out about
          <select name="type">
            <option>A role / opportunity</option>
            <option>A client project</option>
            <option>A collaboration</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Message
          <textarea required name="message" placeholder="Tell me what you're building..."></textarea>
        </label>
        <button class="play-btn" type="submit"><i data-lucide="send"></i> Send Message</button>
        <p class="form-status" id="contact-status" role="status" aria-live="polite" hidden></p>
        <small>Sends directly to abdullahzafar.codes@gmail.com with instant confirmation.</small>
      </form>
      <aside class="reveal" style="--reveal-delay:80ms">
        <h2>More ways to connect</h2>
        <a target="_blank" rel="noopener noreferrer" href="${links.linkedin}">
          <i data-lucide="linkedin"></i>
          <span><b>LinkedIn</b>in/abdullahz-dev</span>
          <i data-lucide="arrow-up-right"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="${links.github}">
          <i data-lucide="github"></i>
          <span><b>GitHub</b>Abdullah-Zafarr</span>
          <i data-lucide="arrow-up-right"></i>
        </a>
        <div class="contact-email-card" id="copy-email-btn" title="Click to copy email address" role="button" tabindex="0">
          <i data-lucide="mail"></i>
          <span><b>Email (Click to Copy)</b>abdullahzafar.codes@gmail.com</span>
          <i data-lucide="copy" class="contact-copy-icon"></i>
        </div>
      </aside>
    </section>
  </main>
  ${footer()}`;
}

function articleCard(a, index = 0) {
  const delayMs = Math.min(index, 6) * 45;
  return `<article class="article-card reveal" style="--reveal-delay:${delayMs}ms" tabindex="0" data-article-id="${a.id}" data-category="${a.category}" data-search="${a.title.toLowerCase()} ${a.summary.toLowerCase()} ${a.stack.join(' ').toLowerCase()}">
    <div class="article-card-thumb" onclick="openArticle('${a.id}')">
      <img src="${a.image}" alt="${a.title}" loading="lazy" decoding="async">
      <span class="article-category-badge">${a.tag}</span>
      <span class="article-read-time"><i data-lucide="clock"></i> ${a.readTime}</span>
    </div>
    <div class="article-card-body">
      <div class="article-meta-line">
        <span class="article-date">${a.date}</span>
        <span class="article-dot">·</span>
        <span class="article-cat-name">${a.category}</span>
      </div>
      <h3 class="article-card-title" onclick="openArticle('${a.id}')">${a.title}</h3>
      <p class="article-card-summary">${a.summary}</p>
      <div class="article-card-stack">
        ${a.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
      <div class="article-card-actions">
        <button class="play-btn read-btn" onclick="openArticle('${a.id}')">
          <i data-lucide="book-open"></i> Read Log
        </button>
        ${a.repo ? `<a href="${a.repo}" target="_blank" class="info-btn code-btn" title="View Source Code"><i data-lucide="github"></i> Code</a>` : ''}
      </div>
    </div>
  </article>`;
}

function featuredArticleCard(a) {
  return `<section class="featured-editorial-banner reveal" onclick="openArticle('${a.id}')">
    <div class="featured-banner-bg" style="background-image: url('${a.image}');"></div>
    <div class="featured-banner-glow"></div>
    <div class="featured-banner-content">
      <div class="featured-badge-row">
        <span class="featured-spotlight-pill"><i data-lucide="sparkles"></i> TOP STORY</span>
        <span class="featured-tag-pill">${a.tag}</span>
        <span class="featured-time-pill"><i data-lucide="clock"></i> ${a.readTime}</span>
      </div>
      <h2>${a.title}</h2>
      <p>${a.summary}</p>
      <div class="featured-banner-actions">
        <button class="play-btn"><i data-lucide="book-open"></i> Read Featured Story</button>
        <span class="featured-date-note">${a.date} · By Abdullah Zafar</span>
      </div>
    </div>
  </section>`;
}

function articleModal() {
  return `<dialog class="details-modal article-reader-modal" id="article-modal">
    <div class="article-progress-container">
      <div class="article-progress-fill" id="article-progress-fill"></div>
    </div>
    <button class="modal-close" aria-label="Close reader"><i data-lucide="x"></i></button>
    <article class="article-reader-container">
      <header class="reader-header">
        <div class="reader-meta-pills">
          <span class="reader-category" id="modal-article-cat"></span>
          <span class="reader-readtime" id="modal-article-time"></span>
          <span class="reader-date" id="modal-article-date"></span>
        </div>
        <h1 class="reader-title" id="modal-article-title"></h1>
        <p class="reader-summary-lead" id="modal-article-summary"></p>
        <div class="reader-author-bar">
          <img src="${files.portrait}" alt="Abdullah Zafar" class="reader-author-avatar">
          <div class="reader-author-info">
            <strong>Abdullah Zafar</strong>
            <span>AI Systems Engineer · Co-Founder @ Eledra Labs · Top 70 Codeforces</span>
          </div>
          <div class="reader-header-actions" id="modal-article-actions"></div>
        </div>
      </header>
      <div class="reader-divider"></div>
      <div class="reader-content markdown-body" id="modal-article-content"></div>
      <footer class="reader-footer">
        <div class="reader-footer-box">
          <h3>Enjoyed this architectural breakdown?</h3>
          <p>Let's collaborate on production AI systems, voice agents, or low-latency infrastructure.</p>
          <div class="reader-footer-ctas">
            <a href="${routes.contact}" class="play-btn"><i data-lucide="send"></i> Get in Touch</a>
            <a href="${links.github}" target="_blank" class="info-btn"><i data-lucide="github"></i> GitHub</a>
            <a href="${links.linkedin}" target="_blank" class="info-btn"><i data-lucide="linkedin"></i> LinkedIn</a>
          </div>
        </div>
      </footer>
    </article>
  </dialog>`;
}

function blogPage() {
  const featured = articles.find(a => a.featured) || articles[0];
  const categories = ['All', 'Voice AI', 'RAG Architecture', 'Healthcare AI', 'Algorithms', 'Agentic AI'];

  return `${nav('blog')}
  <main class="sub-page blog-page">
    <section class="page-billboard blog-billboard">
      <video class="billboard-video" autoplay loop muted playsinline preload="metadata" poster="assets/images/projects/background-image-for-blogs.webp?v=41">
        <source src="assets/images/projects/BACKGROUND%20VIDEO%20FOR%20BLOGS.webm" type="video/webm">
        <source src="assets/images/projects/BACKGROUND%20VIDEO%20FOR%20BLOGS.mp4" type="video/mp4">
      </video>
      <div>
        <p class="original"><span>A</span> EDITORIAL SERIES · ENGINEERING DISPATCH</p>
        <h1>ENGINEERING LOGS</h1>
        <p>In-depth architectural breakdowns, latency budgeting, zero-framework retrieval, and high-performance algorithms.</p>
      </div>
    </section>

    <div class="blog-container">
      <section class="blog-feed-section">
        <div class="blog-filter-bar">
          <div class="category-pills" id="article-category-filters">
            ${categories.map((c, i) => `<button class="filter-pill ${i===0?'active':''}" data-category="${c}">${c}</button>`).join('')}
          </div>
          <div class="blog-count"><strong id="article-count-display">${articles.length}</strong> Logs Published</div>
        </div>

        <div class="article-grid" id="articles-grid">
          ${articles.map((a, idx) => articleCard(a, idx)).join('')}
        </div>
      </section>
    </div>
  </main>
  ${tvRemoteHint()}
  ${footer()}
  ${articleModal()}
  ${modal()}`;
}

const renderers = { home, projects:projectsPage, experience:experiencePage, about:aboutPage, blog:blogPage, contact:contactPage };
if (pageName && renderers[pageName]) $('#site').innerHTML = renderers[pageName]();
if (pageName === 'home' && hasSelectedProfile()) document.title = 'Home - Abdullah Zafar';
iconify();

function applyProfileUI(profileName) {
  setProfile(profileName);
  if (pageName === 'home') document.title = 'Home - Abdullah Zafar';
  const cfg = profileConfigs[profileName] || profileConfigs.Recruiter;

  const pill = $('#profile-pill');
  if (pill) pill.textContent = profileName.toUpperCase();

  const rankText = $('#billboard-ranking-text');
  if (rankText) rankText.innerHTML = cfg.tagline;

  const descText = $('#billboard-desc-text');
  if (descText) descText.textContent = cfg.description;

  const btns = $('#billboard-buttons-container');
  if (btns) {
    btns.innerHTML = `
      <a href="${cfg.primaryBtn.href}" ${cfg.primaryBtn.external?'target="_blank"':''} class="play-btn" tabindex="0">
        <i data-lucide="${cfg.primaryBtn.icon}"></i> ${cfg.primaryBtn.text}
      </a>
      <a href="${cfg.secondaryBtn.href}" class="info-btn" tabindex="0">
        <i data-lucide="${cfg.secondaryBtn.icon}"></i> ${cfg.secondaryBtn.text}
      </a>
    `;
    iconify(btns);
  }

  const mat = $('#maturity-badge span');
  if (mat) mat.textContent = cfg.maturity;

  const navAvatar = $('.nav-avatar');
  if (navAvatar) {
    const memeSrc = profileMemes[profileName] || profileMemes.Recruiter;
    navAvatar.style.background = 'transparent';
    navAvatar.innerHTML = `<img src="${memeSrc}" alt="${profileName}" decoding="async">`;
  }
  const profileBtn = $('.profile-menu');
  if (profileBtn) {
    profileBtn.title = `Switch Profile (Current: ${profileName})`;
  }

  const railsContainer = $('#browse-rails-container');
  if (railsContainer) {
    railsContainer.innerHTML = renderBrowseRails(profileName);
    bindRailInteractions();
    initIntersectionObserver();
    iconify(railsContainer);
  }
}

function bindRailInteractions(){
  $$('.rail-shell').forEach(shell => {
    const r = $('.title-rail', shell);
    const prevBtn = $('.prev', shell);
    const nextBtn = $('.next', shell);

    if(!r) return;

    let scrollTimeout = null;
    const getScrollStep = () => Math.max(r.clientWidth * 0.75, 260);

    const updateArrows = () => {
      const maxScroll = Math.max(0, r.scrollWidth - r.clientWidth);
      if (maxScroll <= 15) {
        if (prevBtn) { prevBtn.style.opacity = '0'; prevBtn.style.pointerEvents = 'none'; }
        if (nextBtn) { nextBtn.style.opacity = '0'; nextBtn.style.pointerEvents = 'none'; }
        return;
      }

      if (prevBtn) {
        prevBtn.style.opacity = '0.9';
        prevBtn.style.pointerEvents = 'auto';
        prevBtn.setAttribute('title', r.scrollLeft <= 25 ? 'Loop to end' : 'Scroll left');
      }
      if (nextBtn) {
        nextBtn.style.opacity = '0.9';
        nextBtn.style.pointerEvents = 'auto';
        nextBtn.setAttribute('title', r.scrollLeft >= maxScroll - 25 ? 'Restart from beginning' : 'Scroll right');
      }
    };

    nextBtn?.addEventListener('click', () => {
      const maxScroll = Math.max(0, r.scrollWidth - r.clientWidth);
      if (maxScroll <= 15) return;

      // When cards end (or within 25px of the end), restart from the beginning!
      if (r.scrollLeft >= maxScroll - 25) {
        r.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const step = getScrollStep();
        if (r.scrollLeft + step >= maxScroll - 25) {
          r.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          r.scrollBy({ left: step, behavior: 'smooth' });
        }
      }
      setTimeout(updateArrows, 450);
    });

    prevBtn?.addEventListener('click', () => {
      const maxScroll = Math.max(0, r.scrollWidth - r.clientWidth);
      if (maxScroll <= 15) return;

      // When at the beginning (or within 25px of start), loop to the end!
      if (r.scrollLeft <= 25) {
        r.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        const step = getScrollStep();
        if (r.scrollLeft - step <= 25) {
          r.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          r.scrollBy({ left: -step, behavior: 'smooth' });
        }
      }
      setTimeout(updateArrows, 450);
    });

    // Smooth drag-to-scroll support without trapping vertical wheel scroll
    let isDown = false;
    let hasDragged = false;
    let startX = 0;
    let startScroll = 0;
    let cachedOffsetLeft = 0;
    let dragRaf = 0;
    let pendingScrollLeft = 0;

    r.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || e.target.closest('a, button')) return;
      isDown = true;
      hasDragged = false;
      delete r.dataset.dragged;
      cachedOffsetLeft = r.offsetLeft;
      startX = e.pageX - cachedOffsetLeft;
      startScroll = r.scrollLeft;
    });

    r.addEventListener('mouseleave', () => {
      if (isDown) {
        isDown = false;
        r.classList.remove('is-dragging');
      }
    });

    r.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        r.classList.remove('is-dragging');
        if (hasDragged) {
          r.dataset.dragged = 'true';
          setTimeout(() => { delete r.dataset.dragged; }, 80);
        }
      }
    });

    r.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - cachedOffsetLeft;
      const delta = x - startX;
      if (!hasDragged && Math.abs(delta) < 6) return;
      hasDragged = true;
      r.classList.add('is-dragging');
      e.preventDefault();
      pendingScrollLeft = startScroll - delta * 1.4;
      if (!dragRaf) {
        dragRaf = requestAnimationFrame(() => {
          dragRaf = 0;
          r.scrollLeft = pendingScrollLeft;
          updateArrows();
        });
      }
    });

    r.addEventListener('scroll', () => {
      r.classList.add('is-scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        r.classList.remove('is-scrolling');
        updateArrows();
      }, 150);
    }, { passive: true });

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(updateArrows);
      ro.observe(r);
    }

    updateArrows();
  });

  $$('[data-info]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    openDetails(btn.dataset.info);
  }));

  $$('.title-card').forEach(c => {
    c.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      const railEl = c.closest('.title-rail');
      if (railEl?.classList.contains('is-dragging') || railEl?.dataset.dragged === 'true') return;

      const p = projects.find(x => x.id === c.dataset.project);
      if (p?.hasCollection) {
        openDetails(p.id);
      } else if (p?.repo) {
        window.open(p.repo, '_blank', 'noopener,noreferrer');
      }
    });

    c.addEventListener('mouseleave', () => {
      c.classList.remove('card-open');
      c.classList.remove('tv-focus');
      c.blur();
    });
  });
}

let observerInstance = null;
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function triggerHeroReveal() {
  const hero = $('#hero-billboard');
  if (!hero) return;
  if (prefersReducedMotion()) {
    hero.classList.remove('hero-waiting');
    hero.classList.add('hero-ready');
    return;
  }
  hero.classList.remove('hero-ready');
  hero.classList.add('hero-waiting');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      hero.classList.remove('hero-waiting');
      hero.classList.add('hero-ready');
    });
  });
}

function staggerStageItems(container, selector, animClass = 'stage-item-enter', stepMs = 45, extraClass = '') {
  if (!container || prefersReducedMotion()) return;
  const items = $$(selector, container).filter(el => !el.hidden);
  if (!items.length) return;
  items.forEach((el, idx) => {
    const delay = Math.min(idx, 8) * stepMs;
    el.classList.remove(animClass);
    if (extraClass) el.classList.remove(extraClass);
    el.style.setProperty('--stagger-delay', `${delay}ms`);
  });
  requestAnimationFrame(() => {
    items.forEach((el, idx) => {
      const delay = Math.min(idx, 8) * stepMs;
      el.classList.add(animClass);
      if (extraClass) el.classList.add(extraClass);
      const cleanup = () => {
        el.classList.remove(animClass);
        if (extraClass) el.classList.remove(extraClass);
        el.style.removeProperty('--stagger-delay');
      };
      el.addEventListener('animationend', e => {
        if (e.target === el) cleanup();
      }, { once: true });
      setTimeout(cleanup, 1100 + delay);
    });
  });
}

function animateCountUp(el) {
  if (!el || el.dataset.counted === '1') return;
  el.dataset.counted = '1';
  const target = parseInt(el.dataset.countTo, 10);
  if (Number.isNaN(target)) return;
  const prefix = el.dataset.countPrefix || '';
  const suffix = el.dataset.countSuffix || '';
  if (prefersReducedMotion()) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }
  const duration = target >= 50 ? 1150 : 850;
  const start = performance.now();
  const tick = now => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(eased * target);
    el.textContent = `${prefix}${val}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = `${prefix}0${suffix}`;
  requestAnimationFrame(tick);
}

function onElementRevealed(el) {
  if (!el || el.dataset.animDone === '1') return;
  el.dataset.animDone = '1';
  if (el.classList.contains('rail-section') && !el.classList.contains('skill-rail')) {
    staggerStageItems(el, '.title-card, .continue-card', 'rail-card-enter', 55);
  }
  const counter = el.querySelector('[data-count-to]');
  if (counter) animateCountUp(counter);
}

function closeDialogSmooth(dialog, onClosed) {
  if (!dialog || !dialog.open || dialog.classList.contains('is-closing')) return;
  const finish = () => {
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
    onClosed?.();
  };
  if (prefersReducedMotion()) {
    finish();
    return;
  }
  dialog.classList.add('is-closing');
  let done = false;
  const onceFinish = () => {
    if (done) return;
    done = true;
    finish();
  };
  dialog.addEventListener('animationend', e => {
    if (e.target === dialog) onceFinish();
  }, { once: true });
  setTimeout(onceFinish, 230);
}
window.closeCertModal = () => closeDialogSmooth($('#cert-modal'));

function initIntersectionObserver(){
  observerInstance?.disconnect();
  const els = $$('.reveal');
  if (!els.length) return;
  if (prefersReducedMotion()) {
    els.forEach(el => {
      el.classList.add('revealed');
      const counter = el.querySelector('[data-count-to]');
      if (counter) animateCountUp(counter);
    });
    return;
  }
  const thresholdY = window.innerHeight * 0.92;
  const belowFold = [];
  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < thresholdY) {
      requestAnimationFrame(() => {
        el.classList.add('revealed');
        onElementRevealed(el);
      });
    } else {
      belowFold.push(el);
    }
  });
  observerInstance = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
      entry.target.classList.add('revealed');
      onElementRevealed(entry.target);
      observerInstance.unobserve(entry.target);
    }
  }), { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
  belowFold.forEach(el => observerInstance.observe(el));
}

function initTVKeyboardNavigation(){
  let activeFocusEl = null;
  let isKeyboardNav = false;

  window.addEventListener('keydown', e => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.key)) {
      isKeyboardNav = true;
    }
  });
  window.addEventListener('pointerdown', () => {
    isKeyboardNav = false;
  });

  function getFocusableElements() {
    const dialog = $('#details-modal');
    if (dialog && dialog.open) {
      return $$('button, a, input, [tabindex="0"]', dialog).filter(el => !el.hidden && el.offsetParent !== null);
    }
    const artDialog = $('#article-modal');
    if (artDialog && artDialog.open) {
      return $$('button, a, input, [tabindex="0"]', artDialog).filter(el => !el.hidden && el.offsetParent !== null);
    }
    return $$('.billboard-buttons a, .title-card, .continue-card, .skill-tile, .project-grid .title-card, .project-catalog-card, .article-card, .filter-pill, .episode, .stack-section span, .achievement-row article, .footer-links a, .eledra-links-row a', document)
      .filter(el => !el.hidden && el.offsetParent !== null);
  }

  window.addEventListener('keydown', e => {
    const dialog = $('#details-modal');
    const artDialog = $('#article-modal');
    const searchBox = $('.search-box');

    if (e.key === 'Escape') {
      const lightbox = $('#study-lightbox');
      if (lightbox && !lightbox.hidden) {
        closeStudyLightbox();
        e.preventDefault();
        return;
      }
      if (dialog && dialog.open) {
        closeDialogSmooth(dialog, () => {
          clearParam('project');
          dismissCardFocus();
          setTimeout(dismissCardFocus, 25);
        });
        e.preventDefault();
        return;
      }
      if (artDialog && artDialog.open) {
        closeDialogSmooth(artDialog, () => {
          clearParam('article');
          dismissCardFocus();
          setTimeout(dismissCardFocus, 25);
        });
        e.preventDefault();
        return;
      }
      const certDialog = $('#cert-modal');
      if (certDialog && certDialog.open) {
        closeDialogSmooth(certDialog);
        e.preventDefault();
        return;
      }
      const searchDrop = $('#search-dropdown');
      if (searchBox?.classList.contains('open') || (searchDrop && !searchDrop.hidden)) {
        searchBox?.classList.remove('open');
        if (searchDrop) {
          searchDrop.hidden = true;
          searchDrop.innerHTML = '';
        }
        const input = $('.search-box input');
        if (input) input.value = '';
        $('.search-close')?.classList.remove('has-val');
        $$('.title-card, .list-item-card, .article-card, .project-catalog-card, .deck-card').forEach(c => {
          c.hidden = false;
        });
        $('#search-empty-state')?.remove();
        e.preventDefault();
        return;
      }
      $('#notif-dropdown')?.classList.remove('open');
      $('.mobile-drawer')?.classList.remove('open');
      dismissCardFocus();
      return;
    }

    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT' || e.target.closest?.('#search-dropdown, .search-box')) {
      return;
    }

    if ((e.key === '/' || e.key === 's' || e.key === 'S') && !e.ctrlKey && !e.metaKey) {
      if (!dialog?.open && !artDialog?.open) {
        e.preventDefault();
        searchBox?.classList.add('open');
        $('.search-box input')?.focus();
        return;
      }
    }

    if (e.key === 'p' || e.key === 'P') {
      if (!dialog?.open && !artDialog?.open) {
        clearProfile();
        location.href = routes.home;
        return;
      }
    }

    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      const lightbox = $('#study-lightbox');
      if (lightbox && !lightbox.hidden) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          openStudyLightbox((activeLightboxIdx + 1) % designArchiveStudies.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          openStudyLightbox((activeLightboxIdx - 1 + designArchiveStudies.length) % designArchiveStudies.length);
        }
        return;
      }
      const items = getFocusableElements();
      if (!items.length) return;

      e.preventDefault();
      let currentIndex = items.indexOf(document.activeElement);
      if (currentIndex === -1) currentIndex = items.indexOf(activeFocusEl);

      let nextIndex = currentIndex;

      if (e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % items.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + items.length) % items.length;
      } else if (e.key === 'ArrowDown') {
        const currentRect = items[currentIndex]?.getBoundingClientRect();
        if (currentRect) {
          const below = items.filter((it, idx) => idx > currentIndex && it.getBoundingClientRect().top > currentRect.bottom - 10);
          nextIndex = below.length ? items.indexOf(below[0]) : (currentIndex + 1) % items.length;
        } else {
          nextIndex = 0;
        }
      } else if (e.key === 'ArrowUp') {
        const currentRect = items[currentIndex]?.getBoundingClientRect();
        if (currentRect) {
          const above = items.filter((it, idx) => idx < currentIndex && it.getBoundingClientRect().bottom < currentRect.top + 10);
          nextIndex = above.length ? items.indexOf(above[above.length - 1]) : Math.max(0, currentIndex - 1);
        } else {
          nextIndex = 0;
        }
      }

      const target = items[nextIndex];
      if (target) {
        $$('.tv-focus').forEach(el => el.classList.remove('tv-focus'));
        target.classList.add('tv-focus');
        target.focus();
        activeFocusEl = target;

        const parentRail = target.closest('.title-rail');
        if (parentRail) {
          target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }

    if ((e.key === 'Enter' || e.key === ' ') && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(document.activeElement?.tagName)) {
      const active = document.activeElement;
      if (active?.classList.contains('title-card')) {
        e.preventDefault();
        const p = projects.find(x => x.id === active.dataset.project);
        if (p?.hasCollection) openDetails(p.id);
        else if (p?.repo) window.open(p.repo, '_blank', 'noopener,noreferrer');
      } else if (active?.classList.contains('project-catalog-card') || active?.classList.contains('deck-card')) {
        e.preventDefault();
        openDetails(active.dataset.project);
      } else if (active?.classList.contains('article-card')) {
        e.preventDefault();
        const artId = active.dataset.articleId;
        if (artId) openArticle(artId);
      } else if (active?.classList.contains('episode')) {
        e.preventDefault();
        const title = active.querySelector('h3')?.textContent || 'Career Episode';
        const meta = active.querySelector('b')?.textContent || '';
        showToast(`${title} · ${meta}`);
      }
    }
  });

  document.addEventListener('focusin', e => {
    if (e.target.classList?.contains('title-card') || e.target.classList?.contains('continue-card')) {
      if (isKeyboardNav) {
        $$('.tv-focus').forEach(el => el.classList.remove('tv-focus'));
        e.target.classList.add('tv-focus');
        activeFocusEl = e.target;
      }
    }
  });

  document.addEventListener('focusout', e => {
    if (e.target.classList?.contains('title-card') || e.target.classList?.contains('continue-card')) {
      setTimeout(() => {
        if (!e.target.contains(document.activeElement) && document.activeElement !== e.target) {
          e.target.classList.remove('tv-focus');
        }
      }, 50);
    }
  });
}

function setup(){
  const navEl = $('.netflix-nav');
  let scrollTicking = false;
  const updateScrollUI = () => {
    scrollTicking = false;
    navEl?.classList.toggle('scrolled', scrollY > 40);
    const pending = $$('.reveal:not(.revealed)');
    if (!pending.length) return;
    const cutoff = window.innerHeight * 0.94;
    pending.forEach(el => {
      if (el.getBoundingClientRect().top < cutoff) {
        el.classList.add('revealed');
        onElementRevealed(el);
        observerInstance?.unobserve(el);
      }
    });
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Delegated cursor spotlight sheen on interactive cards (rAF-coalesced)
  if (window.matchMedia?.('(hover: hover)').matches && !prefersReducedMotion()) {
    let sheenRaf = 0;
    let sheenTarget = null;
    let sheenX = 0;
    let sheenY = 0;
    document.addEventListener('pointermove', e => {
      const cardEl = e.target.closest?.('.project-catalog-card, .article-card, .achievement-row article, .list-item-card');
      if (!cardEl) return;
      sheenTarget = cardEl;
      sheenX = e.clientX;
      sheenY = e.clientY;
      if (!sheenRaf) {
        sheenRaf = requestAnimationFrame(() => {
          sheenRaf = 0;
          if (!sheenTarget) return;
          const rect = sheenTarget.getBoundingClientRect();
          sheenTarget.style.setProperty('--mx', `${Math.round(sheenX - rect.left)}px`);
          sheenTarget.style.setProperty('--my', `${Math.round(sheenY - rect.top)}px`);
        });
      }
    }, { passive: true });
  }

  $('.mobile-toggle')?.addEventListener('click', () => $('.mobile-drawer')?.classList.add('open'));
  $('.drawer-close')?.addEventListener('click', () => $('.mobile-drawer')?.classList.remove('open'));

  // Search Engine & Live Dropdown Controller
  const searchBox = $('.search-box');
  const searchInput = $('.search-box input');
  const searchToggle = $('.search-toggle');
  const searchClose = $('.search-close');
  const searchDropdown = $('#search-dropdown');

  const highlightMatch = (text, query) => {
    if (!query || !text) return text || '';
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="search-highlight">$1</mark>');
  };

  const closeSearchDropdown = () => {
    if (searchDropdown) {
      searchDropdown.hidden = true;
      searchDropdown.innerHTML = '';
      searchInput?.setAttribute('aria-expanded', 'false');
    }
  };

  const openSearchBar = () => {
    searchBox?.classList.add('open');
    searchInput?.focus();
    if (searchInput?.value?.trim()) {
      renderSearchDropdown(searchInput.value.trim());
    }
  };

  const closeSearchBar = () => {
    searchBox?.classList.remove('open');
    closeSearchDropdown();
    if (searchInput) {
      searchInput.value = '';
      searchClose?.classList.remove('has-val');
      searchInput.setAttribute('aria-expanded', 'false');
    }
    $$('.title-card, .list-item-card, .article-card, .project-catalog-card, .deck-card').forEach(c => {
      c.hidden = false;
    });
    $('#search-empty-state')?.remove();
  };

  const resetSearch = () => {
    if (searchInput) {
      searchInput.value = '';
      searchClose?.classList.remove('has-val');
    }
    closeSearchDropdown();
    $$('.title-card, .list-item-card, .article-card, .project-catalog-card, .deck-card').forEach(c => {
      c.hidden = false;
    });
    $('#search-empty-state')?.remove();
  };

  const renderSearchDropdown = (query) => {
    if (!searchDropdown) return;
    const q = (query || '').toLowerCase().trim();
    if (!q) {
      closeSearchDropdown();
      return;
    }

    const matchedProjects = (typeof projects !== 'undefined' ? projects : []).filter(p => {
      const searchStr = `${p.title || ''} ${p.short || ''} ${p.desc || ''} ${(p.stack || []).join(' ')}`.toLowerCase();
      return searchStr.includes(q);
    });

    const matchedArticles = (typeof articles !== 'undefined' ? articles : []).filter(a => {
      const searchStr = `${a.title || ''} ${a.summary || ''} ${a.category || ''} ${(a.stack || []).join(' ')}`.toLowerCase();
      return searchStr.includes(q);
    });

    searchDropdown.hidden = false;
    searchInput?.setAttribute('aria-expanded', 'true');

    if (matchedProjects.length === 0 && matchedArticles.length === 0) {
      searchDropdown.innerHTML = `
        <div class="search-drop-empty">
          <i data-lucide="search-x" class="search-empty-icon"></i>
          <strong>No matches found for "${query}"</strong>
          <p>Try searching by key technology or architecture:</p>
          <div class="search-quick-tags">
            <button type="button" class="quick-filter-tag" data-q="Voice AI">Voice AI</button>
            <button type="button" class="quick-filter-tag" data-q="RAG">RAG</button>
            <button type="button" class="quick-filter-tag" data-q="LangGraph">LangGraph</button>
            <button type="button" class="quick-filter-tag" data-q="Python">Python</button>
            <button type="button" class="quick-filter-tag" data-q="FastAPI">FastAPI</button>
          </div>
        </div>
      `;
    } else {
      searchDropdown.innerHTML = `
        <div class="search-drop-inner">
          ${matchedProjects.length ? `
            <div class="search-drop-section">
              <div class="search-drop-section-title">
                <span>PROJECTS</span>
                <small>${matchedProjects.length} found</small>
              </div>
              <div class="search-drop-items">
                ${matchedProjects.map(p => `
                  <div class="search-drop-item" data-project-id="${p.id}" tabindex="0" role="option">
                    <img src="${p.image}" alt="${p.title}" class="search-drop-thumb" onerror="this.style.display='none'">
                    <div class="search-drop-info">
                      <div class="search-drop-heading">
                        <strong>${highlightMatch(p.title, q)}</strong>
                      </div>
                      <p class="search-drop-desc">${p.desc}</p>
                      <div class="search-drop-tags">
                        ${(p.stack || []).map(s => `<span class="${s.toLowerCase().includes(q) ? 'match-tag' : ''}">${s}</span>`).join('')}
                      </div>
                    </div>
                    <i data-lucide="chevron-right" class="search-drop-chevron"></i>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${matchedArticles.length ? `
            <div class="search-drop-section">
              <div class="search-drop-section-title">
                <span>ENGINEERING LOGS</span>
                <small>${matchedArticles.length} found</small>
              </div>
              <div class="search-drop-items">
                ${matchedArticles.map(a => `
                  <div class="search-drop-item article-drop-item" data-article-id="${a.id}" tabindex="0" role="option">
                    <div class="search-drop-icon"><i data-lucide="book-open"></i></div>
                    <div class="search-drop-info">
                      <div class="search-drop-heading">
                        <strong>${highlightMatch(a.title, q)}</strong>
                        <span class="search-drop-read">${a.readTime || '5 min read'}</span>
                      </div>
                      <p class="search-drop-desc">${a.summary}</p>
                      <div class="search-drop-tags">
                        <span class="category-tag">${a.category}</span>
                        ${(a.stack || []).map(s => `<span class="${s.toLowerCase().includes(q) ? 'match-tag' : ''}">${s}</span>`).join('')}
                      </div>
                    </div>
                    <i data-lucide="chevron-right" class="search-drop-chevron"></i>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="search-drop-footer">
            <a href="${routes.projects}?search=${encodeURIComponent(query)}" class="search-drop-all-btn">
              <span>View all results in Projects Catalog</span>
              <i data-lucide="arrow-right"></i>
            </a>
          </div>
        </div>
      `;
    }

    iconify(searchDropdown);

    $$('.search-drop-item[data-project-id]', searchDropdown).forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.projectId;
        closeSearchDropdown();
        if (typeof openDetails === 'function') openDetails(id);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const id = el.dataset.projectId;
          closeSearchDropdown();
          if (typeof openDetails === 'function') openDetails(id);
        }
      });
    });

    $$('.search-drop-item[data-article-id]', searchDropdown).forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.articleId;
        closeSearchDropdown();
        if (typeof openArticle === 'function') openArticle(id);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const id = el.dataset.articleId;
          closeSearchDropdown();
          if (typeof openArticle === 'function') openArticle(id);
        }
      });
    });

    $$('.quick-filter-tag', searchDropdown).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const tag = btn.dataset.q;
        if (searchInput) {
          searchInput.value = tag;
          searchInput.dispatchEvent(new Event('input', { bubbles: true }));
          searchInput.focus();
        }
      });
    });
  };

  const executeSearch = (val) => {
    const q = (val || '').trim();
    if (!q) return;

    if (pageName === 'projects') {
      closeSearchDropdown();
      const catalogEl = $('#catalog-container');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      location.href = `${routes.projects}?search=${encodeURIComponent(q)}`;
    }
  };

  // Toggle button click: open if closed; if open and has text, execute search; if open and empty, close
  searchToggle?.addEventListener('click', e => {
    e.stopPropagation();
    if (!searchBox?.classList.contains('open')) {
      openSearchBar();
    } else {
      const val = searchInput?.value?.trim() || '';
      if (val) {
        executeSearch(val);
      } else {
        closeSearchBar();
      }
    }
  });

  // Clear button click
  searchClose?.addEventListener('click', e => {
    e.stopPropagation();
    if (searchInput?.value) {
      resetSearch();
      searchInput.focus();
    } else {
      closeSearchBar();
    }
  });

  // Live input handler
  searchInput?.addEventListener('input', e => {
    const val = e.target.value;
    const trimmed = val.toLowerCase().trim();

    if (val.length > 0) {
      searchClose?.classList.add('has-val');
    } else {
      searchClose?.classList.remove('has-val');
    }

    renderSearchDropdown(trimmed);

    // If on projects or blog page, live-filter cards on the page
    if (pageName === 'projects' || pageName === 'blog') {
      const cards = $$('.title-card, .list-item-card, .article-card, .project-catalog-card, .deck-card');
      let visibleCount = 0;
      cards.forEach(c => {
        const searchData = c.dataset.search || '';
        const match = trimmed ? searchData.includes(trimmed) : true;
        c.hidden = !match;
        if (match) visibleCount++;
      });

      let emptyState = $('#search-empty-state');
      if (trimmed && visibleCount === 0) {
        if (!emptyState) {
          emptyState = document.createElement('div');
          emptyState.id = 'search-empty-state';
          emptyState.className = 'search-empty-state';
          const targetContainer = $('#catalog-container') || $('#articles-grid');
          targetContainer?.insertAdjacentElement('afterbegin', emptyState);
        }
        emptyState.innerHTML = `
          <div class="empty-state-content">
            <i data-lucide="search-x" class="empty-search-icon"></i>
            <h3>No titles found for "${trimmed}"</h3>
            <p>We couldn't find any matches. Try searching for <code>Voice AI</code>, <code>RAG</code>, <code>LangGraph</code>, or <code>Python</code>.</p>
            <button class="play-btn clear-search-btn" id="empty-clear-search-btn"><i data-lucide="rotate-ccw"></i> Clear Search</button>
          </div>
        `;
        iconify(emptyState);
        $('#empty-clear-search-btn')?.addEventListener('click', () => {
          resetSearch();
          searchInput?.focus();
        });
      } else {
        emptyState?.remove();
      }
    }
  });

  // Enter & navigation keys in search box
  searchInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeSearch(searchInput.value);
    } else if (e.key === 'ArrowDown') {
      if (searchDropdown && !searchDropdown.hidden) {
        const firstItem = searchDropdown.querySelector('.search-drop-item, .quick-filter-tag, .search-drop-all-btn');
        if (firstItem) {
          e.preventDefault();
          firstItem.focus();
        }
      }
    }
  });

  // Keyboard navigation within the live search dropdown
  searchDropdown?.addEventListener('keydown', e => {
    const focusable = $$('.search-drop-item, .quick-filter-tag, .search-drop-all-btn', searchDropdown);
    if (!focusable.length) return;

    const currIdx = focusable.indexOf(document.activeElement);

    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Escape'].includes(e.key)) {
      e.stopPropagation();
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currIdx === -1 || currIdx === focusable.length - 1) {
        focusable[0].focus();
      } else {
        focusable[currIdx + 1].focus();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currIdx <= 0) {
        searchInput?.focus();
        if (searchInput) {
          const len = searchInput.value.length;
          searchInput.setSelectionRange(len, len);
        }
      } else {
        focusable[currIdx - 1].focus();
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusable[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      focusable[focusable.length - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchDropdown();
      searchInput?.focus();
    }
  });

  // Click outside search container to close dropdown and collapse if empty
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrapper')) {
      closeSearchDropdown();
      if (!searchInput?.value?.trim()) {
        searchBox?.classList.remove('open');
      }
    }
  });

  // Notifications toggle
  $('.notif-toggle')?.addEventListener('click', e => {
    e.stopPropagation();
    $('#notif-dropdown')?.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.notification-wrapper')) {
      $('#notif-dropdown')?.classList.remove('open');
    }
  });

  // Projects View Toggle (3D Deck / Grid / List)
  const deckBtn = $('#view-deck-btn');
  const gridBtn = $('#view-grid-btn');
  const listBtn = $('#view-list-btn');
  const catalog = $('#catalog-container');

  const setProjectsViewMode = (mode) => {
    localStorage.setItem('az-projects-view', mode);
    deckBtn?.classList.toggle('active', mode === 'deck');
    gridBtn?.classList.toggle('active', mode === 'grid');
    listBtn?.classList.toggle('active', mode === 'list');

    if (catalog) {
      catalog.className = `catalog-view-stage ${mode}-mode`;
      if (mode === 'deck') {
        catalog.innerHTML = renderDeckView(projects);
        bindDeckInteractions();
        staggerStageItems(catalog, '.deck-card', 'deck-item-enter', 65, 'plate-sheen-play');
      } else if (mode === 'list') {
        catalog.innerHTML = `<div class="project-grid list-mode">${projects.map(p => listCard(p)).join('')}</div>`;
        staggerStageItems(catalog, '.list-item-card', 'stage-item-enter', 55);
      } else {
        catalog.innerHTML = `<div class="project-grid">${projects.map(p => projectCatalogCard(p)).join('')}</div>`;
        staggerStageItems(catalog, '.project-catalog-card', 'stage-item-enter', 55);
      }
    }
    bindRailInteractions();
    if (catalog) iconify(catalog);
    initIntersectionObserver?.();
  };

  deckBtn?.addEventListener('click', () => setProjectsViewMode('deck'));
  gridBtn?.addEventListener('click', () => setProjectsViewMode('grid'));
  listBtn?.addEventListener('click', () => setProjectsViewMode('list'));

  if ($('#fanned-deck-track')) {
    bindDeckInteractions();
    staggerStageItems(catalog, '.deck-card', 'deck-item-enter', 65, 'plate-sheen-play');
  } else if (catalog) {
    staggerStageItems(catalog, '.project-catalog-card, .list-item-card', 'stage-item-enter', 55);
  }

  // Sound Toggle on Profile Screen
  $('#sound-toggle')?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('az-sound', soundEnabled ? 'true' : 'false');
    const btn = $('#sound-toggle');
    if (btn) {
      btn.innerHTML = `<i data-lucide="${soundEnabled?'volume-2':'volume-x'}"></i> Sound ${soundEnabled?'on':'off'}`;
      iconify(btn);
    }
  });

  // 1-Click Copy Email on Contact Page
  const copyEmailHandler = async () => {
    const email = 'abdullahzafar.codes@gmail.com';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('Email address copied to clipboard!');
    } catch {
      showToast(`Copy failed — use ${email}`);
    }
  };
  $('#copy-email-btn')?.addEventListener('click', copyEmailHandler);
  $('#copy-email-btn')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      copyEmailHandler();
    }
  });

  bindRailInteractions();

  const gate = $('#profiles');
  if (gate) {
    const savedProfile = getSavedProfile();
    if (savedProfile) {
      gate.remove();
      applyProfileUI(savedProfile);
      triggerHeroReveal();
    } else {
      $$('.viewer', gate).forEach(v => v.addEventListener('click', () => {
        const selected = v.dataset.profile;
        setProfile(selected);
        v.classList.add('chosen');
        $$('.viewer', gate).filter(x => x !== v).forEach(x => x.classList.add('not-chosen'));
        gate.classList.add('profile-selecting');

        if (soundEnabled) {
          const sound = new Audio('assets/audio/netflix-sound.mp3');
          sound.volume = 0.72;
          sound.play().catch(() => {});
        }

        setTimeout(() => {
          gate.classList.add('profile-exit');
          applyProfileUI(selected);
          triggerHeroReveal();
          if (pageName === 'home') document.title = 'Home - Abdullah Zafar';
        }, 1250);

        setTimeout(() => gate.remove(), 1900);
      }));

      $('.manage-profiles', gate)?.addEventListener('click', () => {
        showToast('Select any persona above to customize the billboard focus, project ordering, and tone.');
      });
    }
  } else {
    triggerHeroReveal();
  }

  $$('.profile-menu').forEach(btn => btn.addEventListener('click', () => {
    clearProfile();
    location.href = routes.home;
  }));

  const handleOutsideDismiss = e => {
    const el = e.target?.closest ? e.target : e.target?.parentElement;
    if (!el || !el.closest('.title-card, .continue-card, .deck-card, .details-modal, .article-reader-modal, .cert-modal-dialog, .modal-close')) {
      dismissCardFocus();
    }
  };
  document.addEventListener('pointerdown', handleOutsideDismiss);
  document.addEventListener('click', handleOutsideDismiss);

  const dialog = $('#details-modal');
  const closeProjectDialog = () => closeDialogSmooth(dialog, () => {
    clearParam('project');
    dismissCardFocus();
    setTimeout(dismissCardFocus, 30);
  });
  $('#details-modal .modal-close')?.addEventListener('click', closeProjectDialog);
  dialog?.addEventListener('click', e => {
    if (e.target === dialog) closeProjectDialog();
  });
  dialog?.addEventListener('cancel', e => {
    e.preventDefault();
    const lightbox = $('#study-lightbox');
    if (lightbox && !lightbox.hidden) {
      closeStudyLightbox();
      return;
    }
    closeProjectDialog();
  });
  dialog?.addEventListener('close', () => {
    closeStudyLightbox();
    clearParam('project');
    dismissCardFocus();
    setTimeout(dismissCardFocus, 30);
  });

  const artDialog = $('#article-modal');
  const closeArticleDialog = () => closeDialogSmooth(artDialog, () => {
    clearParam('article');
    dismissCardFocus();
    setTimeout(dismissCardFocus, 30);
  });
  $('.article-reader-modal .modal-close')?.addEventListener('click', closeArticleDialog);
  artDialog?.addEventListener('click', e => {
    if (e.target === artDialog) closeArticleDialog();
  });
  artDialog?.addEventListener('cancel', e => {
    e.preventDefault();
    closeArticleDialog();
  });
  artDialog?.addEventListener('close', () => {
    clearParam('article');
    dismissCardFocus();
    setTimeout(dismissCardFocus, 30);
  });

  // Blog Category Filtering
  $$('.category-pills .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.category-pills .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      const cards = $$('.article-card');
      let visibleCount = 0;
      cards.forEach(c => {
        const match = cat === 'All' || c.dataset.category === cat;
        c.hidden = !match;
        if (match) {
          c.classList.add('revealed');
          visibleCount++;
        }
      });
      const grid = $('#articles-grid');
      staggerStageItems(grid, '.article-card', 'stage-item-enter', 35);
      const countEl = $('#article-count-display');
      if (countEl) countEl.textContent = visibleCount;
    });
  });

  // Direct Project Param Support
  const targetProject = new URLSearchParams(location.search).get('project');
  if (targetProject) {
    setTimeout(() => openDetails(targetProject), 150);
  }

  // Direct Article Param Support
  const targetArticle = new URLSearchParams(location.search).get('article');
  if (targetArticle) {
    setTimeout(() => openArticle(targetArticle), 150);
  }

  // Direct Search Param Support (e.g. ?search=voice)
  const targetSearch = new URLSearchParams(location.search).get('search');
  if (targetSearch) {
    setTimeout(() => {
      openSearchBar();
      if (searchInput) {
        searchInput.value = targetSearch;
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        closeSearchDropdown();
      }
    }, 150);
  }

  // Article Modal Reading Progress
  const artModal = $('#article-modal');
  const fill = $('#article-progress-fill');
  let artScrollRaf = 0;
  artModal?.addEventListener('scroll', () => {
    if (artScrollRaf) return;
    artScrollRaf = requestAnimationFrame(() => {
      artScrollRaf = 0;
      const scrollTop = artModal.scrollTop;
      const scrollHeight = artModal.scrollHeight - artModal.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      if (fill) fill.style.width = `${progress}%`;
    });
  }, { passive: true });

  $('.tv-hint-close')?.addEventListener('click', () => $('#tv-hint')?.remove());

  initIntersectionObserver();

  // Pause off-screen or hidden-tab background videos and continuous marquees
  const mediaObserver = window.IntersectionObserver ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target;
      if (el.tagName === 'VIDEO') {
        if (entry.isIntersecting && !document.hidden) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      } else {
        el.classList.toggle('is-offscreen', !entry.isIntersecting);
      }
    });
  }, { rootMargin: '120px 0px' }) : null;

  $$('.billboard-video').forEach(v => {
    v.muted = true;
    v.play().catch(() => {});
    mediaObserver?.observe(v);
  });
  $$('.skills-marquee-container').forEach(m => mediaObserver?.observe(m));

  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('tab-hidden', document.hidden);
    $$('.billboard-video').forEach(v => {
      if (document.hidden) v.pause();
      else v.play().catch(() => {});
    });
  });

  // Experience Episode Interactive Feedback & Certificate Viewer
  $$('.episode').forEach(ep => {
    ep.addEventListener('click', e => {
      if (e.target.closest('.cert-badge-btn') || e.target.closest('button')) return;
      const certUrl = ep.dataset.cert;
      const certTitle = ep.dataset.certTitle;
      const certSubtitle = ep.dataset.certSubtitle;
      if (certUrl) {
        openCertModal(certUrl, certTitle, certSubtitle);
      } else {
        const title = ep.querySelector('h3')?.textContent || 'Career Episode';
        const meta = ep.querySelector('b')?.textContent || '';
        showToast(`${title} · ${meta}`);
      }
    });
  });

  const certModalEl = $('#cert-modal');
  if (certModalEl) {
    certModalEl.addEventListener('click', e => {
      if (e.target === certModalEl) closeDialogSmooth(certModalEl);
    });
    certModalEl.addEventListener('cancel', e => {
      e.preventDefault();
      closeDialogSmooth(certModalEl);
    });
    certModalEl.addEventListener('close', () => {
      dismissCardFocus();
      setTimeout(dismissCardFocus, 30);
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const certParam = urlParams.get('cert');
  if (certParam === 'spiral-lab' || certParam === 'spiral') {
    openCertModal(files.spiralCert, 'Spiral Lab · Certificate of Completion', 'AI and Automation (Batch 3) · July 2026 to September 2026 · Issued by Muhammad Jawwad Hussain, CEO');
  } else if (certParam === 'bricklix') {
    openCertModal(files.bricklixCert, 'Bricklix · Certificate of Completion', 'Artificial Intelligence Internship · March 16, 2026 to May 16, 2026 · Issued by Anas Shahid, Managing Director');
  } else if (certParam === 'niit' || certParam === 'nastp') {
    openCertModal(files.niitLetter, 'NASTP Institute of Information Technology · Admission Offer Letter', 'BS Computer Science · Session Fall 2025 · Air University Constituent College');
  }

  // Contact Form with Web3Forms FormData POST, timeout & verified JSON response
  $('#contact-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const submitBtn = form.querySelector('button[type="submit"]');
    const statusEl = $('#contact-status', form);
    const origHtml = submitBtn ? submitBtn.innerHTML : 'Send Message';
    const d = new FormData(form);
    const name = String(d.get('name') || '').trim();
    const email = String(d.get('email') || '').trim();
    const type = String(d.get('type') || 'Portfolio inquiry').trim();
    const message = String(d.get('message') || '').trim();

    if (d.get('botcheck')) {
      form.reset();
      return;
    }

    if (!name || !email || !message) {
      if (statusEl) {
        statusEl.textContent = 'Please fill in your name, email, and message.';
        statusEl.className = 'form-status error';
        statusEl.hidden = false;
      }
      return;
    }

    if (statusEl) {
      statusEl.hidden = true;
      statusEl.className = 'form-status';
    }

    if (submitBtn) {
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="spin"></i> Sending...`;
      submitBtn.disabled = true;
      iconify(submitBtn);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const payload = new FormData();
      payload.append('access_key', '2764364c-e9f7-490c-b3bb-1e99b3a3b1aa');
      payload.append('name', name);
      payload.append('email', email);
      payload.append('topic', type);
      payload.append('subject', `${type} from ${name} (Portfolio)`);
      payload.append('from_name', `${name} via Portfolio`);
      payload.append('replyto', email);
      payload.append('message', message);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) {
        throw new Error(data.message || 'Submission failed');
      }
      form.reset();
      if (statusEl) {
        statusEl.textContent = 'Message sent. Thanks for reaching out — I will reply soon.';
        statusEl.className = 'form-status success';
        statusEl.hidden = false;
      }
      showToast('Message sent! Thanks for reaching out.');
    } catch {
      const mailtoUrl = `mailto:abdullahzafar.codes@gmail.com?subject=${encodeURIComponent(`${type} — ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      if (statusEl) {
        statusEl.innerHTML = `Could not send automatically. Opening your mail app — or email <a href="${mailtoUrl}">abdullahzafar.codes@gmail.com</a>.`;
        statusEl.className = 'form-status error';
        statusEl.hidden = false;
      }
      showToast('Opening mail client to send message...');
      setTimeout(() => {
        location.href = mailtoUrl;
      }, 500);
    } finally {
      clearTimeout(timeoutId);
      if (submitBtn) {
        submitBtn.innerHTML = origHtml;
        submitBtn.disabled = false;
        iconify(submitBtn);
      }
    }
  });

  initTVKeyboardNavigation();

  // Footer Fun Interactive Cycler
  const funPhrases = [
    'LET’S BUILD SOMETHING.',
    'ARE YOU STILL WATCHING?',
    'WORKS ON MY MACHINE.',
    '0 ERRORS, 42 WARNINGS.',
    'SUB-750MS LATENCY.',
    'SHIP IT TO PROD.',
    'TA-DUM!'
  ];
  let phraseIdx = 0;
  const wordmarkWrap = $('#footer-easter-egg');
  const wordmarkEl = $('#footer-wordmark');
  
  if (wordmarkWrap && wordmarkEl) {
    wordmarkWrap.addEventListener('click', () => {
      phraseIdx = (phraseIdx + 1) % funPhrases.length;
      wordmarkEl.classList.add('wordmark-glitch');
      
      const newPhrase = funPhrases[phraseIdx];
      wordmarkEl.textContent = newPhrase;

      if (newPhrase === 'TA-DUM!') {
        const sound = new Audio('assets/audio/netflix-sound.mp3');
        sound.volume = 0.65;
        sound.play().catch(() => {});
      }

      setTimeout(() => {
        wordmarkEl.classList.remove('wordmark-glitch');
      }, 250);
    });
  }
}

function showToast(msg) {
  let toast = $('#netflix-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'netflix-toast';
    toast.id = 'netflix-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle-2"></i> <span>${msg}</span>`;
  iconify(toast);
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function openArticle(id){
  const a = articles.find(x => x.id === id);
  if(!a) return;
  const d = $('#article-modal');
  if(!d) {
    location.href = `${routes.blog}?article=${encodeURIComponent(id)}`;
    return;
  }

  const url = new URL(window.location);
  url.searchParams.set('article', a.id);
  history.replaceState(null, '', url);

  d.scrollTop = 0;
  const fill = $('#article-progress-fill');
  if (fill) fill.style.width = '0%';

  $('#modal-article-cat').textContent = a.tag;
  $('#modal-article-time').innerHTML = `<i data-lucide="clock"></i> ${a.readTime}`;
  $('#modal-article-date').textContent = a.date;
  $('#modal-article-title').textContent = a.title;
  $('#modal-article-summary').textContent = a.summary;
  $('#modal-article-content').innerHTML = a.content;

  // Enhance code blocks with 1-click copy headers
  $$('#modal-article-content pre').forEach((pre, idx) => {
    const code = pre.querySelector('code');
    const codeText = code ? code.innerText : pre.innerText;
    const langMatch = pre.className.match(/language-(\w+)/) || (code && code.className.match(/language-(\w+)/));
    const lang = langMatch ? langMatch[1] : 'code';

    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-container';
    wrapper.innerHTML = `
      <div class="code-block-header">
        <span>${lang.toUpperCase()}</span>
        <button class="copy-code-btn" data-code-idx="${idx}"><i data-lucide="copy"></i> Copy</button>
      </div>
    `;
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    const copyBtn = wrapper.querySelector('.copy-code-btn');
    copyBtn?.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(codeText).then(() => {
          copyBtn.innerHTML = `<i data-lucide="check"></i> Copied!`;
          iconify(copyBtn);
          setTimeout(() => {
            copyBtn.innerHTML = `<i data-lucide="copy"></i> Copy`;
            iconify(copyBtn);
          }, 2000);
        });
      }
    });
  });

  const actionsEl = $('#modal-article-actions');
  if (actionsEl) {
    actionsEl.innerHTML = `
      ${a.repo ? `<a href="${a.repo}" target="_blank" class="info-btn" title="View Source on GitHub"><i data-lucide="github"></i> Repository</a>` : ''}
      <button class="round secondary share-btn" id="modal-share-btn" title="Copy Link"><i data-lucide="share-2"></i></button>
    `;
    $('#modal-share-btn')?.addEventListener('click', () => {
      const shareUrl = window.location.origin + window.location.pathname + '?article=' + a.id;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast('Article link copied to clipboard!');
        }).catch(() => {});
      }
    });
  }

  iconify(d);
  d.showModal();
}

function buildStudyTile(study, index){
  const [brand, category, folder, hexes] = study;
  const imgUrl = `${ARCHIVE_THUMB_BASE}${folder}.webp`;
  const numLabel = String(index + 1).padStart(2, '0');
  return `<button type="button" class="study-tile" data-study-index="${index}" aria-label="Preview ${brand} — ${category}">
    <div class="study-thumb">
      <img src="${imgUrl}" alt="${brand} ${category} hero design" width="640" height="400" loading="lazy" decoding="async">
      <span class="study-index">${numLabel}</span>
    </div>
    <div class="study-foot">
      <div class="study-copy">
        <strong>${brand}</strong>
        <span>${category}</span>
      </div>
      <span class="study-swatches" aria-hidden="true">
        ${hexes.map(h => `<i style="background:${h}"></i>`).join('')}
      </span>
    </div>
  </button>`;
}

function updateArchiveLoadControls(){
  const total = designArchiveStudies.length;
  const countEl = $('#archive-shown-count');
  if (countEl) countEl.textContent = `Showing ${archiveVisibleCount} of ${total}`;
  const fillEl = $('#archive-progress-fill');
  if (fillEl) fillEl.style.width = `${(archiveVisibleCount / total) * 100}%`;

  const btn = $('#archive-load-more-btn');
  const doneEl = $('#archive-all-loaded');
  const remaining = total - archiveVisibleCount;
  if (remaining <= 0) {
    if (btn) btn.hidden = true;
    if (doneEl) doneEl.hidden = false;
  } else {
    const nextBatch = Math.min(ARCHIVE_BATCH_SIZE, remaining);
    if (btn) {
      btn.hidden = false;
      btn.innerHTML = `<i data-lucide="plus"></i> Load ${nextBatch === 1 ? 'Final Design' : `${nextBatch} More Designs`} <span class="load-more-rem">(${remaining} left)</span>`;
    }
    if (doneEl) doneEl.hidden = true;
    if (btn) iconify(btn);
  }
}

function appendArchiveStudies(count){
  const grid = $('#archive-studies-grid');
  if (!grid) return;
  const start = archiveVisibleCount;
  const end = Math.min(start + count, designArchiveStudies.length);
  if (start >= end) return;

  const frag = document.createElement('div');
  frag.innerHTML = designArchiveStudies
    .slice(start, end)
    .map((study, offset) => buildStudyTile(study, start + offset))
    .join('');

  while (frag.firstElementChild) {
    const tile = frag.firstElementChild;
    tile.addEventListener('click', () => {
      openStudyLightbox(Number(tile.dataset.studyIndex));
    });
    grid.appendChild(tile);
  }

  archiveVisibleCount = end;
  updateArchiveLoadControls();
}

function openStudyLightbox(index){
  const lb = $('#study-lightbox');
  const study = designArchiveStudies[index];
  if (!lb || !study) return;
  activeLightboxIdx = index;
  const [brand, category, folder, hexes] = study;
  const total = designArchiveStudies.length;
  const imgUrl = `${ARCHIVE_FULL_BASE}${folder}.webp`;
  const folderUrl = `${ARCHIVE_REPO_BASE}${folder}`;
  const numLabel = `${String(index + 1).padStart(2, '0')} / ${total}`;

  const nextFolder = designArchiveStudies[(index + 1) % total][2];
  const prevFolder = designArchiveStudies[(index - 1 + total) % total][2];
  new Image().src = `${ARCHIVE_FULL_BASE}${nextFolder}.webp`;
  new Image().src = `${ARCHIVE_FULL_BASE}${prevFolder}.webp`;

  lb.hidden = false;
  lb.innerHTML = `
    <div class="study-lightbox-panel">
      <div class="study-lightbox-head">
        <div class="study-lightbox-title">
          <span class="study-lightbox-num">${numLabel}</span>
          <div>
            <h3>${brand}</h3>
            <p>${category}</p>
          </div>
        </div>
        <div class="study-lightbox-actions">
          <div class="study-lightbox-palette" aria-label="Color palette">
            ${hexes.map(h => `<span><i style="background:${h}"></i>${h}</span>`).join('')}
          </div>
          <a href="${folderUrl}" target="_blank" rel="noopener noreferrer" class="info-btn study-gh-btn">
            <i data-lucide="github"></i> View Code
          </a>
          <button type="button" class="study-lb-close" id="study-lb-close" aria-label="Close preview">
            <i data-lucide="x"></i>
          </button>
        </div>
      </div>
      <div class="study-lightbox-stage">
        <button type="button" class="study-lb-nav prev" id="study-lb-prev" aria-label="Previous design">
          <i data-lucide="chevron-left"></i>
        </button>
        <div class="study-lightbox-frame">
          <img src="${imgUrl}" alt="${brand} — ${category} desktop preview">
        </div>
        <button type="button" class="study-lb-nav next" id="study-lb-next" aria-label="Next design">
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </div>
  `;
  iconify(lb);

  $('#study-lb-close', lb)?.addEventListener('click', closeStudyLightbox);
  $('#study-lb-prev', lb)?.addEventListener('click', () => {
    openStudyLightbox((activeLightboxIdx - 1 + total) % total);
  });
  $('#study-lb-next', lb)?.addEventListener('click', () => {
    openStudyLightbox((activeLightboxIdx + 1) % total);
  });
  lb.onclick = e => {
    if (e.target === lb) closeStudyLightbox();
  };
  $('#study-lb-close', lb)?.focus();
}

function closeStudyLightbox(){
  const lb = $('#study-lightbox');
  if (!lb) return;
  lb.hidden = true;
  lb.innerHTML = '';
  activeLightboxIdx = -1;
}

function renderArchiveCollection(d, repoUrl){
  const section = $('#modal-collection', d);
  if (!section) return;
  archiveVisibleCount = 0;
  section.hidden = false;
  section.innerHTML = `
    <div class="collection-head">
      <div>
        <h3>Individual Designs</h3>
        <p>Curated flagship sequence. Click any design to inspect full size or open its source folder.</p>
      </div>
      <span class="collection-counter" id="archive-shown-count">Showing 0 of ${designArchiveStudies.length}</span>
    </div>
    <div class="archive-studies-grid" id="archive-studies-grid"></div>
    <div class="collection-footer">
      <div class="collection-progress" aria-hidden="true">
        <span id="archive-progress-fill"></span>
      </div>
      <div class="collection-footer-actions">
        <button type="button" class="archive-load-more-btn" id="archive-load-more-btn"></button>
        <span class="archive-all-loaded" id="archive-all-loaded" hidden>All ${designArchiveStudies.length} designs loaded</span>
        <a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="collection-repo-link">
          Open full repository on GitHub <i data-lucide="arrow-up-right"></i>
        </a>
      </div>
    </div>
  `;

  appendArchiveStudies(ARCHIVE_BATCH_SIZE);

  $('#archive-load-more-btn', section)?.addEventListener('click', () => {
    appendArchiveStudies(ARCHIVE_BATCH_SIZE);
  });
}

function openDetails(id){
  const p = projects.find(x => x.id === id);
  if(!p) return;
  const d = $('#details-modal');
  if(!d) {
    location.href = `${routes.projects}?project=${encodeURIComponent(id)}`;
    return;
  }

  const url = new URL(window.location);
  url.searchParams.set('project', p.id);
  history.replaceState(null, '', url);

  closeStudyLightbox();
  d.scrollTop = 0;
  d.classList.toggle('is-collection', !!p.hasCollection);

  $('.modal-hero-media img', d).src = p.image;
  $('.modal-hero-media img', d).alt = `${p.title} preview`;
  $('.modal-hero h2', d).textContent = p.title;
  $('.modal-match', d).textContent = `${p.match} Match · ${p.year} · ${p.runtime}`;
  $('.modal-desc', d).textContent = p.desc;
  $('.modal-stack', d).textContent = p.stack.join(', ');
  const genreEl = $('.modal-genre', d);
  if (genreEl) genreEl.textContent = p.genre || 'AI Engineering';

  if (p.hasCollection) {
    $('.modal-actions', d).innerHTML = `
      <button type="button" class="play-btn" id="modal-explore-studies-btn"><i data-lucide="layout-grid"></i> Explore ${designArchiveStudies.length} Designs</button>
      <a class="info-btn" target="_blank" rel="noopener noreferrer" href="${p.repo}"><i data-lucide="github"></i> View Repository</a>
      <button class="round secondary share-btn" id="modal-project-share-btn" title="Copy Project Link"><i data-lucide="share-2"></i></button>
    `;
    renderArchiveCollection(d, p.repo);
    $('#modal-explore-studies-btn', d)?.addEventListener('click', () => {
      $('#modal-collection', d)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  } else {
    const col = $('#modal-collection', d);
    if (col) {
      col.hidden = true;
      col.innerHTML = '';
    }
    $('.modal-actions', d).innerHTML = `
      <a class="play-btn" target="_blank" rel="noopener noreferrer" href="${p.repo}"><i data-lucide="github"></i> View Repository</a>
      ${p.demo ? `<a class="info-btn" target="_blank" rel="noopener noreferrer" href="${p.demo}"><i data-lucide="${p.demoIcon || 'external-link'}"></i> ${p.demoLabel || 'Live Demo'}</a>` : ''}
      <button class="round secondary share-btn" id="modal-project-share-btn" title="Copy Project Link"><i data-lucide="share-2"></i></button>
    `;
  }

  $('#modal-project-share-btn')?.addEventListener('click', () => {
    const shareUrl = window.location.origin + window.location.pathname + '?project=' + p.id;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Project link copied to clipboard!');
      }).catch(() => {});
    }
  });

  iconify(d);
  if (!d.open) d.showModal();
}

function openCertModal(url, title, subtitle){
  const d = $('#cert-modal');
  if(!d) return;
  const img = $('#cert-modal-img', d);
  const titleEl = $('#cert-modal-title', d);
  const subtitleEl = $('#cert-modal-subtitle', d);
  const dl = $('#cert-modal-download', d);
  const fs = $('#cert-modal-fullscreen', d);
  if(img && url) img.src = url;
  if(titleEl && title) titleEl.textContent = title;
  if(subtitleEl && subtitle !== undefined) subtitleEl.textContent = subtitle;
  if(dl && url) {
    dl.href = url;
    const filename = url.split('/').pop();
    dl.download = `Abdullah-Zafar-${filename}`;
  }
  if(fs && url) fs.href = url;
  iconify(d);
  d.showModal();
}
window.openCertModal = openCertModal;

setup();

// Register Service Worker for PWA Offline Caching
if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
