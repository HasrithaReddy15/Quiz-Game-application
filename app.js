// QuizVerse - Direct Dashboard E-Learning Platform Core Engine (No Hints Edition)

// 1. Detailed 12-Course Dataset with specialized 6-question quiz decks
const coursesData = [
    {
        id: "python",
        title: "Python Programming",
        quizzesCompleted: 8,
        quizzesCount: 10,
        progress: 80,
        difficulty: "Easy",
        colorClass: "type-bg-blue",
        icon: "🐍",
        questions: [
            {
                type: "single",
                title: "Which of the following is correct syntax to output 'Hello World' in Python?",
                choices: ["console.log('Hello World')", "print('Hello World')", "System.out.println('Hello World')", "echo 'Hello World'"],
                correct: 1,
                hint: "Python uses a simple direct word to print output."
            },
            {
                type: "tf",
                title: "In Python, variable names are case-sensitive (e.g., 'age' and 'Age' are different).",
                choices: ["True", "False"],
                correct: 0,
                hint: "Case sensitivity is standard across modern programming languages."
            },
            {
                type: "fill",
                title: "What keyword is used to start writing a custom function definition in Python?",
                correct: "def",
                placeholder: "Type keyword...",
                hint: "It is short for 'define'."
            },
            {
                type: "multiple",
                title: "Which of the following are valid collection data types in Python? (Select all that apply)",
                choices: ["List", "Tuple", "Dictionary", "Arraylist"],
                correct: [0, 1, 2],
                hint: "Three of these are built-in Python collections. One is Java."
            },
            {
                type: "match",
                title: "Match the Python collection brackets with their correct data type names.",
                leftItems: ["[] List", "() Tuple", "{} Dict", "{} Set"],
                rightItems: ["Curly braces (key-value)", "Square brackets", "Curly braces (values only)", "Parentheses"],
                correctPairs: {
                    "[] List": "Square brackets",
                    "() Tuple": "Parentheses",
                    "{} Dict": "Curly braces (key-value)",
                    "{} Set": "Curly braces (values only)"
                },
                hint: "Lists use square brackets; sets and dictionaries share curly brackets."
            },
            {
                type: "drag",
                title: "Sort these steps to outline standard file reading execution order in Python (top to bottom):",
                items: [
                    "Open file using open() function",
                    "Read file contents via read() method",
                    "Close the file connection with close()",
                    "Process and output content string"
                ],
                correctOrder: [
                    "Open file using open() function",
                    "Read file contents via read() method",
                    "Process and output content string",
                    "Close the file connection with close()"
                ],
                hint: "Always open first, read second, process it, then clean up the file pointer."
            }
        ]
    },
    {
        id: "dsa",
        title: "Data Structures & Algorithms",
        quizzesCompleted: 6,
        quizzesCount: 12,
        progress: 50,
        difficulty: "Hard",
        colorClass: "type-bg-purple",
        icon: "📊",
        questions: [
            {
                type: "single",
                title: "What is the worst-case time complexity of searching in a standard Binary Search Tree (BST)?",
                choices: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                correct: 2,
                hint: "In the worst case, a BST can become skewed like a single list."
            },
            {
                type: "tf",
                title: "A Queue works on the principle of LIFO (Last In First Out).",
                choices: ["True", "False"],
                correct: 1,
                hint: "Think of a queue at a movie ticket counter."
            },
            {
                type: "fill",
                title: "Which data structure uses LIFO ordering and provides push/pop operations?",
                correct: "Stack",
                placeholder: "Type data structure name...",
                hint: "Think of a pile of plates."
            },
            {
                type: "multiple",
                title: "Which algorithms are classified as divide-and-conquer sorting approaches? (Select all that apply)",
                choices: ["Bubble Sort", "Merge Sort", "Quick Sort", "Insertion Sort"],
                correct: [1, 2],
                hint: "Look for recursively partitioned sorting methods."
            },
            {
                type: "match",
                title: "Match the data structures with their primary operational properties.",
                leftItems: ["Stack", "Queue", "Graph", "Array"],
                rightItems: ["FIFO ordering", "LIFO ordering", "Nodes and edges", "Contiguous index memory"],
                correctPairs: {
                    "Stack": "LIFO ordering",
                    "Queue": "FIFO ordering",
                    "Graph": "Nodes and edges",
                    "Array": "Contiguous index memory"
                },
                hint: "Stack is LIFO, Queue is FIFO."
            },
            {
                type: "drag",
                title: "Sort the standard complexities scale from fastest to slowest execution rates:",
                items: [
                    "Merge Sort O(n log n)",
                    "Linear Search O(n)",
                    "Bubble Sort O(n²)",
                    "Constant Time O(1)"
                ],
                correctOrder: [
                    "Constant Time O(1)",
                    "Merge Sort O(n log n)",
                    "Linear Search O(n)",
                    "Bubble Sort O(n²)"
                ],
                hint: "Logarithmic time is faster than quadratic time."
            }
        ]
    },
    {
        id: "webdev",
        title: "Web Development",
        quizzesCompleted: 10,
        quizzesCount: 10,
        progress: 100,
        difficulty: "Medium",
        colorClass: "type-bg-teal",
        icon: "🌐",
        questions: [
            {
                type: "single",
                title: "Which HTML5 tag is used to embed client-side interactive drawings?",
                choices: ["<canvas>", "<svg>", "<graphics>", "<paint>"],
                correct: 0,
                hint: "It uses a pixel-based raster canvas script."
            },
            {
                type: "tf",
                title: "CSS grid layouts are strictly one-dimensional, whereas Flexbox is two-dimensional.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Grid handles rows and columns simultaneously. Flexbox handles single axes."
            },
            {
                type: "fill",
                title: "What is the name of the JS method used to register listener events on DOM nodes?",
                correct: "addEventListener",
                placeholder: "Type method name...",
                hint: "It has camelCase and starts with add."
            },
            {
                type: "multiple",
                title: "Which of the following are valid state management libraries in JS? (Select all that apply)",
                choices: ["Redux", "Zustand", "Webpack", "Pinia"],
                correct: [0, 1, 3],
                hint: "Webpack is a module bundler, not a state library."
            },
            {
                type: "match",
                title: "Match the web technology with its main functional domain.",
                leftItems: ["HTML", "CSS", "Javascript", "SQL"],
                rightItems: ["Presentation design", "Markup content structure", "Data storage querying", "Behavior logic scripting"],
                correctPairs: {
                    "HTML": "Markup content structure",
                    "CSS": "Presentation design",
                    "Javascript": "Behavior logic scripting",
                    "SQL": "Data storage querying"
                },
                hint: "HTML structures, CSS styles, JS codes, SQL fetches database information."
            },
            {
                type: "drag",
                title: "Sort the standard HTTP request-response flow lifecycle steps:",
                items: [
                    "Client resolves DNS server IP address",
                    "Browser sends HTTP GET request",
                    "Server compiles response code payload",
                    "Client browser renders HTML DOM content"
                ],
                correctOrder: [
                    "Client resolves DNS server IP address",
                    "Browser sends HTTP GET request",
                    "Server compiles response code payload",
                    "Client browser renders HTML DOM content"
                ],
                hint: "DNS resolution must always establish connection paths before resource payloads transmit."
            }
        ]
    },
    {
        id: "cyber",
        title: "Cyber Security",
        quizzesCompleted: 2,
        quizzesCount: 8,
        progress: 25,
        difficulty: "Hard",
        colorClass: "type-bg-pink",
        icon: "🔒",
        questions: [
            {
                type: "single",
                title: "Which port does HTTPS securely broadcast on by default?",
                choices: ["80", "443", "8080", "22"],
                correct: 1,
                hint: "Normal HTTP broadcasts on 80. Secure HTTP uses 443."
            },
            {
                type: "tf",
                title: "Symmetric encryption utilizes a public key to encrypt and a separate private key to decrypt data.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Symmetric means 'same key'. Asymmetric uses separate public/private pairings."
            },
            {
                type: "fill",
                title: "What acronym describes a malicious software application designed to lock user files and demand payments?",
                correct: "Ransomware",
                placeholder: "Type malware type...",
                hint: "It demands a 'ransom'."
            },
            {
                type: "multiple",
                title: "Which of the following represent standard multi-factor authentication (MFA) factors? (Select all)",
                choices: ["Something you know", "Something you have", "Something you are", "Somewhere you buy"],
                correct: [0, 1, 2],
                hint: "MFA includes knowledge, possession, and biometric factors."
            },
            {
                type: "match",
                title: "Match the security threat vectors with their core descriptions.",
                leftItems: ["Phishing", "DDOS", "SQL Injection", "Brute Force"],
                rightItems: ["Flooding network with packets", "Malicious email link scams", "Database code input hacking", "Guessing passwords exhaustively"],
                correctPairs: {
                    "Phishing": "Malicious email link scams",
                    "DDOS": "Flooding network with packets",
                    "SQL Injection": "Database code input hacking",
                    "Brute Force": "Guessing passwords exhaustively"
                },
                hint: "DDOS is flooding; phishing uses fake messages."
            },
            {
                type: "drag",
                title: "Sort the defense stages of a secure system incident response lifecycle:",
                items: [
                    "Preparation and setting firewalls",
                    "Detection and isolating infected nodes",
                    "Eradication of active malware software",
                    "Post-incident review and updating logs"
                ],
                correctOrder: [
                    "Preparation and setting firewalls",
                    "Detection and isolating infected nodes",
                    "Eradication of active malware software",
                    "Post-incident review and updating logs"
                ],
                hint: "Preparation is preventative; review is final phase."
            }
        ]
    },
    {
        id: "java",
        title: "Java Programming",
        quizzesCompleted: 0,
        quizzesCount: 10,
        progress: 0,
        difficulty: "Medium",
        colorClass: "type-bg-blue",
        icon: "☕",
        questions: [
            {
                type: "single",
                title: "Which class is the root of the class hierarchy in Java?",
                choices: ["String", "Object", "Class", "System"],
                correct: 1,
                hint: "Every class in Java directly or indirectly inherits from this."
            },
            {
                type: "tf",
                title: "Java supports multiple inheritance of classes directly using the 'extends' keyword.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Java avoids the Diamond Problem by restricting multiple extends."
            },
            {
                type: "fill",
                title: "What is the access modifier keyword that makes a member visible only within its own class?",
                correct: "private",
                placeholder: "Type keyword...",
                hint: "It locks access from inheritance and external packages."
            },
            {
                type: "multiple",
                title: "Which of the following are wrapper classes in Java? (Select all that apply)",
                choices: ["Integer", "Double", "int", "Boolean"],
                correct: [0, 1, 3],
                hint: "Look for classes with capitalized names. 'int' is a primitive."
            },
            {
                type: "match",
                title: "Match the Java collections with their structural descriptions.",
                leftItems: ["ArrayList", "HashMap", "HashSet", "LinkedList"],
                rightItems: ["Unique values only", "Key-value pairings", "Index-based dynamic array", "Doubly-linked node structures"],
                correctPairs: {
                    "ArrayList": "Index-based dynamic array",
                    "HashMap": "Key-value pairings",
                    "HashSet": "Unique values only",
                    "LinkedList": "Doubly-linked node structures"
                },
                hint: "ArrayList uses indices; HashMap maps keys."
            },
            {
                type: "drag",
                title: "Sort the Java compilation execution flow steps (top to bottom):",
                items: [
                    "Write source code in .java files",
                    "Compile source code to bytecode .class",
                    "Load classes into JVM memory",
                    "JVM executes bytecodes via JIT compiler"
                ],
                correctOrder: [
                    "Write source code in .java files",
                    "Compile source code to bytecode .class",
                    "Load classes into JVM memory",
                    "JVM executes bytecodes via JIT compiler"
                ],
                hint: "Compilation precedes JVM loading and bytecode execution."
            }
        ]
    },
    {
        id: "cprog",
        title: "C Programming",
        quizzesCompleted: 0,
        quizzesCount: 8,
        progress: 0,
        difficulty: "Medium",
        colorClass: "type-bg-blue",
        icon: "👾",
        questions: [
            {
                type: "single",
                title: "Which operator is used to determine the memory address of a variable in C?",
                choices: ["*", "&", "->", "."],
                correct: 1,
                hint: "It is the reference address operator."
            },
            {
                type: "tf",
                title: "In C, local variables are automatically initialized to zero by default.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Uninitialized local variables in C hold garbage values."
            },
            {
                type: "fill",
                title: "What standard library function is used to dynamically allocate memory in C?",
                correct: "malloc",
                placeholder: "Type function name...",
                hint: "Short for 'memory allocation'."
            },
            {
                type: "multiple",
                title: "Which of the following are valid storage classes in C? (Select all)",
                choices: ["auto", "static", "register", "global"],
                correct: [0, 1, 2],
                hint: "'extern' is one, but 'global' is not a keyword."
            },
            {
                type: "match",
                title: "Match C keywords with their correct descriptions.",
                leftItems: ["struct", "union", "enum", "void"],
                rightItems: ["Shared memory structure", "Named integer constants", "User-defined collection type", "Empty data type / no pointer"],
                correctPairs: {
                    "struct": "User-defined collection type",
                    "union": "Shared memory structure",
                    "enum": "Named integer constants",
                    "void": "Empty data type / no pointer"
                },
                hint: "Union members share memory; struct allocations are distinct."
            },
            {
                type: "drag",
                title: "Sort the C compilation pipeline phases:",
                items: [
                    "Preprocessing directives (.i file)",
                    "Compilation to assembly (.s file)",
                    "Assembly translation (.o file)",
                    "Linking files into executable"
                ],
                correctOrder: [
                    "Preprocessing directives (.i file)",
                    "Compilation to assembly (.s file)",
                    "Assembly translation (.o file)",
                    "Linking files into executable"
                ],
                hint: "Preprocessing replaces headers, followed by compiler, assembler, and linker."
            }
        ]
    },
    {
        id: "cloud",
        title: "Cloud Computing",
        quizzesCompleted: 0,
        quizzesCount: 12,
        progress: 0,
        difficulty: "Hard",
        colorClass: "type-bg-teal",
        icon: "☁️",
        questions: [
            {
                type: "single",
                title: "What does the cloud service model acronym 'SaaS' stand for?",
                choices: ["Software as a Service", "Storage as a System", "Security as an Asset", "Server as a Service"],
                correct: 0,
                hint: "It represents end-user software delivered over the web."
            },
            {
                type: "tf",
                title: "A private cloud model shares the exact same physical host hardware with external corporations.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Private cloud is dedicated to a single organization."
            },
            {
                type: "fill",
                title: "What term describes the ability to dynamically scale cloud resources up or down on-demand?",
                correct: "Elasticity",
                placeholder: "Type keyword...",
                hint: "Think of rubber bands stretching."
            },
            {
                type: "multiple",
                title: "Which of the following are public cloud service providers? (Select all)",
                choices: ["AWS", "Google Cloud", "Microsoft Azure", "LocalHost Server"],
                correct: [0, 1, 2],
                hint: "The big three hold public hyperscale networks."
            },
            {
                type: "match",
                title: "Match the AWS cloud services with their primary categories.",
                leftItems: ["EC2", "S3", "RDS", "Lambda"],
                rightItems: ["Managed Relational Database", "Virtual Compute Servers", "Object Storage Service", "Serverless Code Execution"],
                correctPairs: {
                    "EC2": "Virtual Compute Servers",
                    "S3": "Object Storage Service",
                    "RDS": "Managed Relational Database",
                    "Lambda": "Serverless Code Execution"
                },
                hint: "S3 stores files; EC2 runs operating systems."
            },
            {
                type: "drag",
                title: "Sort the cloud migration stages:",
                items: [
                    "Assess current local infrastructure",
                    "Design target cloud architecture",
                    "Migrate data and database instances",
                    "Optimize costs and resource plans"
                ],
                correctOrder: [
                    "Assess current local infrastructure",
                    "Design target cloud architecture",
                    "Migrate data and database instances",
                    "Optimize costs and resource plans"
                ],
                hint: "Assessment is initial; optimization is ongoing final step."
            }
        ]
    },
    {
        id: "ai",
        title: "Artificial Intelligence",
        quizzesCompleted: 0,
        quizzesCount: 10,
        progress: 0,
        difficulty: "Hard",
        colorClass: "type-bg-purple",
        icon: "🧠",
        questions: [
            {
                type: "single",
                title: "What search algorithm expands nodes based on heuristic estimates without keeping path costs?",
                choices: ["A* Search", "Dijkstra Search", "Greedy Best-First Search", "Depth-First Search"],
                correct: 2,
                hint: "It only values how close the target appears to be."
            },
            {
                type: "tf",
                title: "Strong AI (Artificial General Intelligence) is currently fully solved and widely deployed in industry.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Current deployments are Narrow AI (specialized)."
            },
            {
                type: "fill",
                title: "What test evaluates a machine's ability to exhibit intelligent behavior equivalent to a human?",
                correct: "Turing Test",
                placeholder: "Type test name...",
                hint: "Proposed by Alan Turing in 1950."
            },
            {
                type: "multiple",
                title: "Which of the following are sub-fields or applications of Artificial Intelligence? (Select all)",
                choices: ["NLP", "Computer Vision", "Robotics", "Virtual Reality Hardware"],
                correct: [0, 1, 2],
                hint: "Three represent cognitive algorithms; VR is hardware."
            },
            {
                type: "match",
                title: "Match the AI terminology with its description.",
                leftItems: ["Heuristic", "Agent", "Ontology", "Backtracking"],
                rightItems: ["Named concept representations", "Rule-of-thumb approximation", "Depth-first search refinement", "Perceives and executes actions"],
                correctPairs: {
                    "Heuristic": "Rule-of-thumb approximation",
                    "Agent": "Perceives and executes actions",
                    "Ontology": "Named concept representations",
                    "Backtracking": "Depth-first search refinement"
                },
                hint: "Agent acts; heuristic approximates."
            },
            {
                type: "drag",
                title: "Sort the basic AI agent cycle steps:",
                items: [
                    "Perceive environment via sensors",
                    "Update internal state records",
                    "Formulate action using algorithms",
                    "Execute action via actuators"
                ],
                correctOrder: [
                    "Perceive environment via sensors",
                    "Update internal state records",
                    "Formulate action using algorithms",
                    "Execute action via actuators"
                ],
                hint: "Sensors are input; actuators are output."
            }
        ]
    },
    {
        id: "ml",
        title: "Machine Learning",
        quizzesCompleted: 0,
        quizzesCount: 12,
        progress: 0,
        difficulty: "Hard",
        colorClass: "type-bg-purple",
        icon: "🤖",
        questions: [
            {
                type: "single",
                title: "Which algorithm finds a boundary line separating data points of different classes?",
                choices: ["Linear Regression", "K-Means Clustering", "Support Vector Machine", "Apriori Algorithm"],
                correct: 2,
                hint: "It maximizes the margin between classes."
            },
            {
                type: "tf",
                title: "Unsupervised learning requires labeled training datasets to discover structural patterns.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Supervised needs labels; unsupervised clusters unlabeled vectors."
            },
            {
                type: "fill",
                title: "What evaluation technique splits data into subsets to avoid model overfitting?",
                correct: "Cross-validation",
                placeholder: "Type keyword...",
                hint: "K-fold is a common type."
            },
            {
                type: "multiple",
                title: "Which of the following are classification algorithms? (Select all that apply)",
                choices: ["Logistic Regression", "Random Forest", "Naive Bayes", "Linear Regression"],
                correct: [0, 1, 2],
                hint: "Linear regression predicts continuous variables."
            },
            {
                type: "match",
                title: "Match ML concepts with their definitions.",
                leftItems: ["Supervised", "Unsupervised", "Reinforcement", "Overfitting"],
                rightItems: ["Clustering unlabelled data", "High variance on training sets", "Reward feedback cycles", "Label-based training model"],
                correctPairs: {
                    "Supervised": "Label-based training model",
                    "Unsupervised": "Clustering unlabelled data",
                    "Reinforcement": "Reward feedback cycles",
                    "Overfitting": "High variance on training sets"
                },
                hint: "Reinforcement uses rewards."
            },
            {
                type: "drag",
                title: "Sort the ML project pipeline steps:",
                items: [
                    "Gather and clean datasets",
                    "Feature engineering and scaling",
                    "Train models via algorithms",
                    "Evaluate predictions on test sets"
                ],
                correctOrder: [
                    "Gather and clean datasets",
                    "Feature engineering and scaling",
                    "Train models via algorithms",
                    "Evaluate predictions on test sets"
                ],
                hint: "Clean data first; evaluate model accuracy last."
            }
        ]
    },
    {
        id: "dbms",
        title: "Database Management System",
        quizzesCompleted: 6,
        quizzesCount: 6,
        progress: 100,
        difficulty: "Medium",
        colorClass: "type-bg-orange",
        icon: "🗄️",
        questions: [
            {
                type: "single",
                title: "What does the 'A' in database ACID transaction properties stand for?",
                choices: ["Availability", "Atomicity", "Algorithm", "Allocation"],
                correct: 1,
                hint: "It ensures all-or-nothing transaction completeness."
            },
            {
                type: "tf",
                title: "A primary key column can accept NULL values as long as they are unique.",
                choices: ["True", "False"],
                correct: 1,
                hint: "Primary keys must be unique and non-null."
            },
            {
                type: "fill",
                title: "What relational database normalization level removes partial functional dependencies?",
                correct: "2NF",
                placeholder: "Type NF level (e.g. 1NF, 2NF)...",
                hint: "It requires being in 1NF and separating partial key lookups."
            },
            {
                type: "multiple",
                title: "Which of the following represent standard SQL join categories? (Select all)",
                choices: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "INDEX JOIN"],
                correct: [0, 1, 2],
                hint: "Index is an optimization, not a logical join."
            },
            {
                type: "match",
                title: "Match SQL clauses with their database operations.",
                leftItems: ["SELECT", "WHERE", "GROUP BY", "ORDER BY"],
                rightItems: ["Aggregate records together", "Specify columns to fetch", "Sort results row lists", "Filter rows matching logic"],
                correctPairs: {
                    "SELECT": "Specify columns to fetch",
                    "WHERE": "Filter rows matching logic",
                    "GROUP BY": "Aggregate records together",
                    "ORDER BY": "Sort results row lists"
                },
                hint: "SELECT retrieves; WHERE filters."
            },
            {
                type: "drag",
                title: "Sort the SQL query compilation evaluation order (logical sequence):",
                items: [
                    "FROM source database tables",
                    "WHERE filters match lines",
                    "SELECT requested columns list",
                    "ORDER BY sorting preferences"
                ],
                correctOrder: [
                    "FROM source database tables",
                    "WHERE filters match lines",
                    "SELECT requested columns list",
                    "ORDER BY sorting preferences"
                ],
                hint: "Tables are fetched first; sorting is final action."
            }
        ]
    },
    {
        id: "os",
        title: "Operating Systems",
        quizzesCompleted: 0,
        quizzesCount: 8,
        progress: 0,
        difficulty: "Medium",
        colorClass: "type-bg-orange",
        icon: "💿",
        questions: [
            {
                type: "single",
                title: "What condition occurs when two processes wait infinitely for resources held by each other?",
                choices: ["Starvation", "Context Switch", "Deadlock", "Segmentation"],
                correct: 2,
                hint: "Neither process can proceed."
            },
            {
                type: "tf",
                title: "Paging splits physical memory into fixed-sized blocks called frames.",
                choices: ["True", "False"],
                correct: 0,
                hint: "Pages match logical memory; frames match physical allocations."
            },
            {
                type: "fill",
                title: "What term describes the quick switching of the CPU from one process stack to another?",
                correct: "Context Switch",
                placeholder: "Type term...",
                hint: "It saves register states and loads new ones."
            },
            {
                type: "multiple",
                title: "Which of the following are CPU scheduling algorithms? (Select all)",
                choices: ["Round Robin", "SJF", "Priority", "LRU"],
                correct: [0, 1, 2],
                hint: "LRU is for page replacement in memory."
            },
            {
                type: "match",
                title: "Match operating system structures with their core functions.",
                leftItems: ["Kernel", "Mutex", "Semaphore", "Daemon"],
                rightItems: ["Mutual exclusion lock tool", "Active core hardware interface", "Background system processes", "Integer lock counter tool"],
                correctPairs: {
                    "Kernel": "Active core hardware interface",
                    "Mutex": "Mutual exclusion lock tool",
                    "Semaphore": "Integer lock counter tool",
                    "Daemon": "Background system processes"
                },
                hint: "Kernel is OS core; Mutex is binary semaphore."
            },
            {
                type: "drag",
                title: "Sort the process state lifecycles:",
                items: [
                    "New process created in system",
                    "Ready queue waiting for scheduling",
                    "Running execution on core",
                    "Terminated and cleaned up"
                ],
                correctOrder: [
                    "New process created in system",
                    "Ready queue waiting for scheduling",
                    "Running execution on core",
                    "Terminated and cleaned up"
                ],
                hint: "Ready precedes CPU running; termination is final."
            }
        ]
    },
    {
        id: "networks",
        title: "Computer Networks",
        quizzesCompleted: 0,
        quizzesCount: 10,
        progress: 0,
        difficulty: "Medium",
        colorClass: "type-bg-blue",
        icon: "🔌",
        questions: [
            {
                type: "single",
                title: "Which layer of the OSI model does the IP protocol operate on?",
                choices: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"],
                correct: 2,
                hint: "It routes packets across logical address domains."
            },
            {
                type: "tf",
                title: "TCP is a connectionless protocol that does not guarantee packet delivery.",
                choices: ["True", "False"],
                correct: 1,
                hint: "TCP is connection-oriented; UDP is connectionless."
            },
            {
                type: "fill",
                title: "What protocol automatically assigns dynamic IP addresses to client nodes on a network?",
                correct: "DHCP",
                placeholder: "Type acronym...",
                hint: "Dynamic Host Configuration Protocol."
            },
            {
                type: "multiple",
                title: "Which of the following are application layer protocols? (Select all)",
                choices: ["HTTP", "DNS", "SMTP", "UDP"],
                correct: [0, 1, 2],
                hint: "UDP operates at the transport layer."
            },
            {
                type: "match",
                title: "Match networking components with their operations.",
                leftItems: ["Router", "Switch", "DNS", "Gateway"],
                rightItems: ["Name to IP translation", "Routing between subnets", "Network entry exit nodes", "MAC address LAN forwarding"],
                correctPairs: {
                    "Router": "Routing between subnets",
                    "Switch": "MAC address LAN forwarding",
                    "DNS": "Name to IP translation",
                    "Gateway": "Network entry exit nodes"
                },
                hint: "Router connects networks; Switch forwards LAN frames."
            },
            {
                type: "drag",
                title: "Sort the TCP three-way handshake packets transmission order:",
                items: [
                    "Client transmits SYN packet",
                    "Server replies with SYN-ACK packet",
                    "Client sends final ACK packet",
                    "Handshake complete (Established)"
                ],
                correctOrder: [
                    "Client transmits SYN packet",
                    "Server replies with SYN-ACK packet",
                    "Client sends final ACK packet",
                    "Handshake complete (Established)"
                ],
                hint: "SYN, SYN-ACK, ACK establishes the socket."
            }
        ]
    }
];

// Registered users database local mockup
let usersDb = {
    "hasritha": { password: "password", name: "Hasritha Reddy" }
};

// Core Application State
let studentName = "Hasritha Reddy";
let currentActivePage = "dashboard";
let activeQuizCourse = null;
let activeQuestionIndex = 0;
let quizScoreXP = 0;
let quizTimer = 30;
let quizTimerInterval = null;
let isPracticeMode = false;
let totalXP = 4750;
let totalCompletedQuizzes = 18;

// Temporary user selections
let quizSelectedSingle = null;
let quizSelectedMultiple = [];
let quizFillValue = "";
let quizSelectedTf = null;
let quizMatchLeftSelected = null;
let quizMatchedPairs = {};
let quizDragItems = [];

// Initialize SPA Lifecycle
window.addEventListener("DOMContentLoaded", () => {
    initDefaults();
    setupAuthHandlers();
    setupLogoutHandlers();
    setupSettingsTabs();
    initRouter();
    renderDashboardFeatured();
    renderFullCoursesGrid();
    renderPracticeGrid();
    setupGlobalControls();
    updateStatsBoard();
});

function initDefaults() {
    // Update user elements in UI globally
    document.getElementById("header-user-name").innerText = studentName;
    document.getElementById("profile-user-name").innerText = studentName + " Midde";
    document.getElementById("set-username").value = studentName;
    document.getElementById("hero-welcome-title").innerText = `Expand Your Mind, ${studentName}!`;
    
    // Set initials avatar fallback
    const initials = studentName.split(" ").map(n => n[0]).join("");
    document.getElementById("header-avatar-fallback").innerText = initials;
    document.getElementById("profile-avatar-fallback").innerText = initials;
}

// Setup login/register tab handlers
function setupAuthHandlers() {
    const tabLogin = document.getElementById("tab-btn-login");
    const tabRegister = document.getElementById("tab-btn-register");
    const formLogin = document.getElementById("form-auth-login");
    const formRegister = document.getElementById("form-auth-register");

    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        formLogin.style.display = "block";
        formRegister.style.display = "none";
    });

    tabRegister.addEventListener("click", () => {
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
        formRegister.style.display = "block";
        formLogin.style.display = "none";
    });

    // Handle registration
    formRegister.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const uname = document.getElementById("reg-username").value.trim().toLowerCase();
        const pass = document.getElementById("reg-password").value;

        if (usersDb[uname]) {
            showToastAlert("Registration Error", "Username already exists.", false);
            return;
        }

        // Add to database
        usersDb[uname] = { password: pass, name: name };
        showToastAlert("Register Successful", "You can now log in under Registered User.", true);

        // Reset inputs
        document.getElementById("reg-name").value = "";
        document.getElementById("reg-username").value = "";
        document.getElementById("reg-password").value = "";

        // Auto transition to login tab and prefill
        tabLogin.click();
        document.getElementById("login-username").value = uname;
        document.getElementById("login-password").value = pass;
    });

    // Handle login
    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        const uname = document.getElementById("login-username").value.trim().toLowerCase();
        const pass = document.getElementById("login-password").value;

        const user = usersDb[uname];
        if (user && user.password === pass) {
            studentName = user.name;
            initDefaults();
            
            // Switch view from login to main dashboard
            document.getElementById("page-login").style.display = "none";
            document.getElementById("main-app-container").style.display = "flex";
            
            showToastAlert("Login Successful", `Welcome to QuizVerse, ${studentName}!`, true);
            window.router("dashboard");
        } else {
            showToastAlert("Auth Error", "Invalid username or password credentials.", false);
        }
    });
}

// Interactive Logout confirmation modal overlay handlers
function setupLogoutHandlers() {
    const logoutModal = document.getElementById("logout-modal");
    
    // Sidebar link triggers modal
    window.triggerLogoutPrompt = function() {
        logoutModal.style.display = "flex";
    };

    // Cancel modal
    document.getElementById("logout-cancel-btn").addEventListener("click", () => {
        logoutModal.style.display = "none";
    });

    // Confirm logout - goes to login page
    document.getElementById("logout-confirm-btn").addEventListener("click", () => {
        logoutModal.style.display = "none";
        
        // Hide main app layout and show auth overlay
        document.getElementById("main-app-container").style.display = "none";
        document.getElementById("page-login").style.display = "flex";
        
        // Clear login form fields
        document.getElementById("login-username").value = "";
        document.getElementById("login-password").value = "";

        showToastAlert("Logged Out", "You have successfully signed out.", false);
    });
}

// Settings Sub-Tabs controller
function setupSettingsTabs() {
    const buttons = document.querySelectorAll("#settings-tab-list .settings-tab-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // Hide all sub-sections
            document.querySelectorAll(".settings-section-block").forEach(sect => {
                sect.style.display = "none";
            });
            
            // Show corresponding section
            const targetSect = btn.getAttribute("data-sect");
            document.getElementById(`settings-sect-${targetSect}`).style.display = "block";
        });
    });

    // Setup save handlers inside settings sub-sections
    document.querySelectorAll(".settings-save-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            // Update username if saved under Account settings
            const user = document.getElementById("set-username").value.trim();
            if (user) {
                studentName = user;
                document.getElementById("header-user-name").innerText = studentName;
                document.getElementById("profile-user-name").innerText = studentName;
                document.getElementById("hero-welcome-title").innerText = `Expand Your Mind, ${studentName}!`;
                
                const initials = studentName.split(" ").map(n => n[0]).join("");
                document.getElementById("header-avatar-fallback").innerText = initials;
                document.getElementById("profile-avatar-fallback").innerText = initials;
            }
            showToastAlert("Settings Applied", "Your preferences have been updated successfully.", true);
        });
    });
}

// SPA Router logic
function initRouter() {
    window.router = function(pageName) {
        if (pageName === "logout-prompt") {
            window.triggerLogoutPrompt();
            return;
        }

        // Deactivate old page view
        const oldPage = document.getElementById(`page-${currentActivePage}`);
        if (oldPage) oldPage.classList.remove("active");

        // Remove active class on left nav sidebar links
        document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
            if (item.getAttribute("data-page") === pageName) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Activate new page view
        const newPage = document.getElementById(`page-${pageName}`);
        if (newPage) {
            newPage.classList.add("active");
            currentActivePage = pageName;
        }

        // Clear active timer when leaving quiz page
        if (pageName !== "quiz" && quizTimerInterval) {
            clearInterval(quizTimerInterval);
        }

        // Update headers titles
        updateHeaderTitles(pageName);
    };

    // Left nav click mappings
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const target = item.getAttribute("data-page");
            window.router(target);
        });
    });

    document.querySelector(".logout-link").addEventListener("click", (e) => {
        e.preventDefault();
        window.router("logout-prompt");
    });
}

function updateHeaderTitles(page) {
    const title = document.getElementById("page-current-title");
    const sub = document.getElementById("page-current-subtitle");

    const mapping = {
        dashboard: { t: "Dashboard Overview", s: `Welcome back, ${studentName}! Here's your learning progress.` },
        courses: { t: "Courses Catalog", s: "Explore and enroll in specialized technology modules." },
        quiz: { t: "Interactive Quiz Mode", s: "Complete the quiz to unlock credentials and gain XP." },
        practice: { t: "Practice Sandbox", s: "Strengthen your concepts without scoring weights." },
        profile: { t: "My Student Profile", s: "Manage your details and view recent activity logs." },
        settings: { t: "Account Settings", s: "Configure password profiles and notification sliders." }
    };

    if (mapping[page]) {
        title.innerText = mapping[page].t;
        sub.innerText = mapping[page].s;
    }
}

// Render Course catalog grids
function renderDashboardFeatured() {
    const container = document.getElementById("dashboard-courses-grid");
    container.innerHTML = "";
    
    // Showcase first 4 courses on dashboard
    coursesData.slice(0, 4).forEach(c => {
        const card = createCourseCardHTML(c, false);
        container.appendChild(card);
    });
}

function renderFullCoursesGrid() {
    const container = document.getElementById("full-courses-grid");
    container.innerHTML = "";
    coursesData.forEach(c => {
        const card = createCourseCardHTML(c, false);
        container.appendChild(card);
    });
}

// Render practice zone catalog grid
function renderPracticeGrid() {
    const container = document.getElementById("practice-courses-grid");
    container.innerHTML = "";
    coursesData.forEach(c => {
        const card = createCourseCardHTML(c, true); // true sets practice triggers
        container.appendChild(card);
    });
}

function createCourseCardHTML(c, practiceModeActive) {
    const div = document.createElement("div");
    div.className = "course-card";
    
    // Choose colors matching categories
    let color = "var(--color-blue)";
    if (c.id === "dsa" || c.id === "ai" || c.id === "ml") color = "var(--color-purple)";
    if (c.id === "webdev" || c.id === "cloud") color = "var(--color-teal)";
    if (c.id === "cyber") color = "var(--color-pink)";
    if (c.id === "dbms" || c.id === "os") color = "var(--color-orange)";

    div.innerHTML = `
        <div class="course-card-header">
            <div class="course-icon-container ${c.colorClass}">
                <span style="font-size: 20px;">${c.icon}</span>
            </div>
            <span class="difficulty-badge ${c.difficulty.toLowerCase()}">${c.difficulty}</span>
        </div>
        <div class="course-info">
            <h4>${c.title}</h4>
            <span class="course-meta-tags">${c.quizzesCompleted} / ${c.quizzesCount} Quizzes Completed</span>
        </div>
        <div class="course-progress-block">
            <div class="progress-label-row">
                <span>Progress</span>
                <span>${c.progress}%</span>
            </div>
            <div class="c-progress-bar-bg">
                <div class="c-progress-bar-fill" style="width: ${c.progress}%; background-color: ${color};"></div>
            </div>
        </div>
        <button class="btn-learn" data-id="${c.id}">${practiceModeActive ? 'Practice Sandbox' : 'Continue Learning'}</button>
    `;

    div.querySelector(".btn-learn").addEventListener("click", () => {
        launchCourseQuiz(c.id, practiceModeActive);
    });

    return div;
}

// Launch Quiz flow
function launchCourseQuiz(courseId, practiceRun = false) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    activeQuizCourse = course;
    activeQuestionIndex = 0;
    quizScoreXP = 0;
    isPracticeMode = practiceRun;

    // Toggle view elements depending on sandbox mode
    const modeBadge = document.getElementById("quiz-mode-badge");
    const timerCard = document.getElementById("quiz-timer-container");
    const metaTitle = document.getElementById("quiz-meta-card-title");
    const metaList = document.getElementById("quiz-meta-card-list");

    if (isPracticeMode) {
        modeBadge.innerText = "Practice Sandbox";
        modeBadge.style.backgroundColor = "rgba(16, 185, 129, 0.08)";
        modeBadge.style.color = "var(--color-teal)";
        timerCard.style.display = "none"; // Hide timer in practice
        
        metaTitle.innerText = "Practice Guidelines";
        metaList.innerHTML = `
            <li>No countdown clock constraints active.</li>
            <li>Correct answers are highlighted immediately.</li>
        `;
    } else {
        modeBadge.innerText = "Standard Mode";
        modeBadge.style.backgroundColor = "rgba(59, 130, 246, 0.08)";
        modeBadge.style.color = "var(--color-blue)";
        timerCard.style.display = "block"; // Show timer in standard mode
        
        metaTitle.innerText = "Quiz Instructions";
        metaList.innerHTML = `
            <li>Provide an answer before submitting.</li>
            <li>The clock resets at 30 seconds for each question.</li>
        `;
    }

    window.router("quiz");
    loadQuizQuestion(activeQuestionIndex);
}

// Load Question details
function loadQuizQuestion(idx) {
    const q = activeQuizCourse.questions[idx];
    const total = activeQuizCourse.questions.length;

    // Reset user selection states
    quizSelectedSingle = null;
    quizSelectedMultiple = [];
    quizFillValue = "";
    quizSelectedTf = null;
    quizMatchLeftSelected = null;
    quizMatchedPairs = {};
    quizDragItems = [];

    // Update progress numbers
    document.getElementById("quiz-question-num").innerText = `Question ${idx + 1} of ${total}`;
    const pct = Math.round(((idx + 1) / total) * 100);
    document.getElementById("quiz-progress-bar").style.width = `${pct}%`;
    document.getElementById("quiz-score-xp").innerText = `Score: +${quizScoreXP} XP`;
    document.getElementById("quiz-subject-badge").innerText = activeQuizCourse.title;
    document.getElementById("quiz-question-title").innerText = q.title;

    const grid = document.getElementById("quiz-options-grid");
    grid.innerHTML = "";
    grid.className = "quiz-options-container";

    // RENDER templates
    if (q.type === "single") {
        q.choices.forEach((choice, choiceIdx) => {
            const card = document.createElement("div");
            card.className = "quiz-choice-card";
            card.innerHTML = `
                <span class="quiz-choice-letter">${String.fromCharCode(65 + choiceIdx)}</span>
                <span class="quiz-choice-text">${choice}</span>
                <div class="quiz-choice-indicator"></div>
            `;
            card.addEventListener("click", () => {
                document.querySelectorAll(".quiz-choice-card").forEach(el => el.classList.remove("selected"));
                card.classList.add("selected");
                quizSelectedSingle = choiceIdx;
                
                // Instantly submit for quick responsive clicks in practice mode
                if (isPracticeMode) {
                    evaluatePracticeSingle(choiceIdx, q.correct);
                }
            });
            grid.appendChild(card);
        });
    }
    else if (q.type === "tf") {
        grid.className = "tf-grid";
        q.choices.forEach((choice, choiceIdx) => {
            const card = document.createElement("div");
            card.className = "tf-card";
            card.innerHTML = `
                <h3>${choice}</h3>
            `;
            card.addEventListener("click", () => {
                document.querySelectorAll(".tf-card").forEach(el => el.classList.remove("selected"));
                card.classList.add("selected");
                quizSelectedTf = choiceIdx;
                
                if (isPracticeMode) {
                    evaluatePracticeTf(choiceIdx, q.correct);
                }
            });
            grid.appendChild(card);
        });
    }
    else if (q.type === "fill") {
        const box = document.createElement("input");
        box.type = "text";
        box.placeholder = q.placeholder || "Type answer here...";
        box.className = "fill-input-box";
        box.id = "fill-input-node";
        box.addEventListener("input", (e) => {
            quizFillValue = e.target.value;
        });
        grid.appendChild(box);
    }
    else if (q.type === "multiple") {
        q.choices.forEach((choice, choiceIdx) => {
            const card = document.createElement("div");
            card.className = "quiz-choice-card";
            card.innerHTML = `
                <span class="quiz-choice-letter">${String.fromCharCode(65 + choiceIdx)}</span>
                <span class="quiz-choice-text">${choice}</span>
                <div class="quiz-choice-indicator"></div>
            `;
            card.addEventListener("click", () => {
                card.classList.toggle("selected");
                if (card.classList.contains("selected")) {
                    quizSelectedMultiple.push(choiceIdx);
                } else {
                    quizSelectedMultiple = quizSelectedMultiple.filter(i => i !== choiceIdx);
                }
            });
            grid.appendChild(card);
        });
    }
    else if (q.type === "match") {
        grid.className = "matching-layout-wrapper";
        const left = document.createElement("div");
        left.className = "matching-column";
        left.id = "q-match-left";

        const right = document.createElement("div");
        right.className = "matching-column";
        right.id = "q-match-right";

        q.leftItems.forEach(item => {
            const tile = document.createElement("div");
            tile.className = "match-tile";
            tile.setAttribute("data-val", item);
            tile.innerHTML = `<span>${item}</span><span class="match-circle"></span>`;
            tile.addEventListener("click", () => {
                if (tile.classList.contains("matched")) return;
                document.querySelectorAll("#q-match-left .match-tile").forEach(el => el.classList.remove("selected"));
                tile.classList.add("selected");
                quizMatchLeftSelected = item;
            });
            left.appendChild(tile);
        });

        const shuffledRight = [...q.rightItems].sort(() => Math.random() - 0.5);
        shuffledRight.forEach(item => {
            const tile = document.createElement("div");
            tile.className = "match-tile";
            tile.setAttribute("data-val", item);
            tile.innerHTML = `<span class="match-circle"></span><span>${item}</span>`;
            tile.addEventListener("click", () => {
                if (tile.classList.contains("matched") || !quizMatchLeftSelected) return;

                quizMatchedPairs[quizMatchLeftSelected] = item;
                const leftTile = document.querySelector(`#q-match-left .match-tile[data-val="${quizMatchLeftSelected}"]`);
                
                leftTile.classList.remove("selected");
                leftTile.classList.add("matched");
                tile.classList.add("matched");

                if (isPracticeMode) {
                    // Practice correctness visual alert
                    const expected = q.correctPairs[quizMatchLeftSelected];
                    if (item === expected) {
                        leftTile.style.borderColor = "var(--color-teal)";
                        tile.style.borderColor = "var(--color-teal)";
                    } else {
                        leftTile.style.borderColor = "var(--color-red)";
                        tile.style.borderColor = "var(--color-red)";
                    }
                }

                quizMatchLeftSelected = null;
            });
            right.appendChild(tile);
        });

        grid.appendChild(left);
        grid.appendChild(right);
    }
    else if (q.type === "drag") {
        const container = document.createElement("div");
        container.className = "drag-drop-container";
        quizDragItems = [...q.items];
        renderDragItems(container);
        grid.appendChild(container);
    }

    if (!isPracticeMode) {
        startQuizTimer();
    } else {
        clearInterval(quizTimerInterval);
    }
}

// Practice specific selection evaluations
function evaluatePracticeSingle(chosen, correct) {
    const cards = document.querySelectorAll(".quiz-choice-card");
    cards.forEach((card, idx) => {
        if (idx === correct) card.classList.add("correct");
        else if (idx === chosen) card.classList.add("incorrect");
    });
}

function evaluatePracticeTf(chosen, correct) {
    const cards = document.querySelectorAll(".tf-card");
    cards.forEach((card, idx) => {
        if (idx === correct) {
            card.classList.add("correct");
        } else if (idx === chosen) {
            card.classList.add("incorrect");
        }
    });
}

// Drag item rendering helpers
function renderDragItems(container) {
    container.innerHTML = "";
    quizDragItems.forEach((item, idx) => {
        const node = document.createElement("div");
        node.className = "drag-item";
        node.innerHTML = `
            <span>${item}</span>
            <div style="display: flex; gap: 8px;">
                <button class="drag-btn-up" style="background:none; border:none; cursor:pointer; color:var(--text-sec);">▲</button>
                <button class="drag-btn-down" style="background:none; border:none; cursor:pointer; color:var(--text-sec);">▼</button>
            </div>
        `;
        
        node.querySelector(".drag-btn-up").addEventListener("click", () => {
            if (idx > 0) {
                const temp = quizDragItems[idx];
                quizDragItems[idx] = quizDragItems[idx - 1];
                quizDragItems[idx - 1] = temp;
                renderDragItems(container);
            }
        });

        node.querySelector(".drag-btn-down").addEventListener("click", () => {
            if (idx < quizDragItems.length - 1) {
                const temp = quizDragItems[idx];
                quizDragItems[idx] = quizDragItems[idx + 1];
                quizDragItems[idx + 1] = temp;
                renderDragItems(container);
            }
        });

        container.appendChild(node);
    });
}

// Timer tick action
function startQuizTimer() {
    clearInterval(quizTimerInterval);
    quizTimer = 30;
    updateTimerUI();

    quizTimerInterval = setInterval(() => {
        quizTimer--;
        if (quizTimer < 0) {
            clearInterval(quizTimerInterval);
            quizTimer = 0;
            updateTimerUI();
            showToastAlert("Time Expired!", "The countdown clock ran out.", false);
            setTimeout(advanceQuizIndex, 2500);
        } else {
            updateTimerUI();
        }
    }, 1000);
}

function updateTimerUI() {
    document.getElementById("quiz-timer-seconds").innerText = quizTimer;
    const ring = document.getElementById("quiz-timer-ring");
    const circumference = 314.15;
    const offset = circumference - (quizTimer / 30) * circumference;
    ring.style.strokeDashoffset = offset;

    if (quizTimer <= 6) {
        ring.style.stroke = "var(--color-red)";
        document.getElementById("quiz-timer-seconds").style.color = "var(--color-red)";
    } else if (quizTimer <= 14) {
        ring.style.stroke = "var(--color-orange)";
        document.getElementById("quiz-timer-seconds").style.color = "var(--color-orange)";
    } else {
        ring.style.stroke = "var(--color-blue)";
        document.getElementById("quiz-timer-seconds").style.color = "var(--text-main)";
    }
}

// Controls logic on Quiz Page
function setupGlobalControls() {
    // Previous Question
    document.getElementById("quiz-prev-btn").addEventListener("click", () => {
        if (activeQuestionIndex > 0) {
            activeQuestionIndex--;
            loadQuizQuestion(activeQuestionIndex);
        } else {
            showToastAlert("First Question", "This is the start of the course quiz.", false);
        }
    });

    // Next Question
    document.getElementById("quiz-next-btn").addEventListener("click", () => {
        const total = activeQuizCourse.questions.length;
        if (activeQuestionIndex < total - 1) {
            activeQuestionIndex++;
            loadQuizQuestion(activeQuestionIndex);
        } else {
            showToastAlert("Last Question reached", "Submit answer or exit to finish.", false);
        }
    });

    // Submit Answer validation
    document.getElementById("quiz-submit-btn").addEventListener("click", () => {
        evaluateQuizAnswer();
    });
}

function evaluateQuizAnswer() {
    const q = activeQuizCourse.questions[activeQuestionIndex];
    let isCorrect = false;
    let feedback = "";

    if (q.type === "single") {
        if (quizSelectedSingle === null) {
            showToastAlert("Empty Submission", "Please pick an option.", false);
            return;
        }
        isCorrect = (quizSelectedSingle === q.correct);
        feedback = isCorrect ? "+100 XP awarded!" : "Incorrect choice selection.";

        document.querySelectorAll(".quiz-choice-card").forEach((card, idx) => {
            card.classList.remove("selected");
            if (idx === q.correct) card.classList.add("correct");
            else if (idx === quizSelectedSingle) card.classList.add("incorrect");
        });
    }
    else if (q.type === "tf") {
        if (quizSelectedTf === null) {
            showToastAlert("Empty Submission", "Select True or False.", false);
            return;
        }
        isCorrect = (quizSelectedTf === q.correct);
        feedback = isCorrect ? "+100 XP awarded!" : "Incorrect statement decision.";

        document.querySelectorAll(".tf-card").forEach((card, idx) => {
            card.classList.remove("selected");
            if (idx === q.correct) card.classList.add("correct");
            else if (idx === quizSelectedTf) card.classList.add("incorrect");
        });
    }
    else if (q.type === "fill") {
        const inputNode = document.getElementById("fill-input-node");
        if (!quizFillValue.trim()) {
            showToastAlert("Empty Submission", "Type keyword string.", false);
            return;
        }
        isCorrect = (quizFillValue.trim().toLowerCase() === q.correct.toLowerCase());
        feedback = isCorrect ? `Correct! +150 XP gained.` : `Incorrect. Correct was: ${q.correct}`;

        if (isCorrect) {
            inputNode.style.borderColor = "var(--color-teal)";
            inputNode.style.backgroundColor = "var(--select-green-bg)";
        } else {
            inputNode.style.borderColor = "var(--color-red)";
            inputNode.style.backgroundColor = "rgba(239, 68, 68, 0.05)";
        }
    }
    else if (q.type === "multiple") {
        if (quizSelectedMultiple.length === 0) {
            showToastAlert("Empty Submission", "Select at least one checkbox.", false);
            return;
        }
        isCorrect = q.correct.every(i => quizSelectedMultiple.includes(i)) && quizSelectedMultiple.every(i => q.correct.includes(i));
        feedback = isCorrect ? "+150 XP awarded!" : "Incorrect selections made.";

        document.querySelectorAll(".quiz-choice-card").forEach((card, idx) => {
            card.classList.remove("selected");
            if (q.correct.includes(idx)) card.classList.add("correct");
            else if (quizSelectedMultiple.includes(idx)) card.classList.add("incorrect");
        });
    }
    else if (q.type === "match") {
        const keys = Object.keys(q.correctPairs);
        if (Object.keys(quizMatchedPairs).length < keys.length) {
            showToastAlert("Incomplete Pairings", "Connect all items before submitting.", false);
            return;
        }
        isCorrect = keys.every(key => quizMatchedPairs[key] === q.correctPairs[key]);
        feedback = isCorrect ? "Perfect connection! +200 XP awarded." : "Incorrect matching pairs.";
    }
    else if (q.type === "drag") {
        isCorrect = q.correctOrder.every((val, idx) => quizDragItems[idx] === val);
        feedback = isCorrect ? "Sorted perfectly! +200 XP awarded." : "Incorrect sorting sequence.";
        
        document.querySelectorAll(".drag-item").forEach((card, idx) => {
            if (q.correctOrder[idx] === quizDragItems[idx]) {
                card.style.borderColor = "var(--color-teal)";
                card.style.backgroundColor = "var(--select-green-bg)";
            } else {
                card.style.borderColor = "var(--color-red)";
                card.style.backgroundColor = "rgba(239, 68, 68, 0.05)";
            }
        });
    }

    clearInterval(quizTimerInterval);
    if (isCorrect) {
        if (!isPracticeMode) {
            quizScoreXP += 100;
            totalXP += 100;
        }
        showToastAlert("Correct Answer!", feedback, true);
    } else {
        showToastAlert("Wrong Answer", feedback, false);
    }

    // Auto advance
    setTimeout(advanceQuizIndex, 2800);
}

// Next index advance
function advanceQuizIndex() {
    const total = activeQuizCourse.questions.length;
    if (activeQuestionIndex < total - 1) {
        activeQuestionIndex++;
        loadQuizQuestion(activeQuestionIndex);
    } else {
        completeActiveQuiz();
    }
}

function completeActiveQuiz() {
    showToastAlert("Quiz Completed!", `You scored +${quizScoreXP} XP. Course progress updated.`, true);
    
    // Update course progress values if in Standard Mode
    if (!isPracticeMode) {
        totalCompletedQuizzes++;
        const idx = coursesData.findIndex(c => c.id === activeQuizCourse.id);
        if (idx !== -1) {
            coursesData[idx].progress = 100; 
            coursesData[idx].quizzesCompleted = coursesData[idx].quizzesCount;
            renderDashboardFeatured();
            renderFullCoursesGrid();
            renderPracticeGrid();
        }
    }

    updateStatsBoard();

    // Go back to Dashboard home
    setTimeout(() => {
        window.router("dashboard");
    }, 1000);
}

function updateStatsBoard() {
    document.getElementById("dash-xp-score").innerText = totalXP.toLocaleString();
    document.getElementById("dash-completed-count").innerText = totalCompletedQuizzes;
}

// Toast Alert System
function showToastAlert(title, message, isSuccess = true) {
    const toast = document.getElementById("toast");
    const icon = document.getElementById("toast-icon");
    const tTitle = document.getElementById("toast-title");
    const tMsg = document.getElementById("toast-message");

    tTitle.innerText = title;
    tMsg.innerText = message;

    if (isSuccess) {
        toast.className = "notification-toast show";
        icon.innerText = "✓";
        icon.style.backgroundColor = "var(--color-teal)";
        toast.style.borderColor = "rgba(16, 185, 129, 0.2)";
        toast.style.boxShadow = "0 10px 40px rgba(16, 185, 129, 0.12)";
    } else {
        toast.className = "notification-toast show";
        icon.innerText = "✗";
        icon.style.backgroundColor = "var(--color-red)";
        toast.style.borderColor = "rgba(239, 68, 68, 0.2)";
        toast.style.boxShadow = "0 10px 40px rgba(239, 68, 68, 0.12)";
    }

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
