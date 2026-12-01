
export interface QuestionSeed {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
}

export const pythonQuestions: QuestionSeed[] = [
  // =====================================
  // EASY – 14 QUESTIONS
  // =====================================

  {
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "fun", "define"],
    answer: 1,
    explanation: "The def keyword is used to define a function in Python.",
    difficulty: "Easy",
    tags: ["Functions", "Basics"]
  },
  {
    question: "Which of these is a valid Python variable name?",
    options: ["2name", "my-name", "my_name", "class"],
    answer: 2,
    explanation: "Python variable names can contain underscores but cannot begin with digits or use reserved keywords.",
    difficulty: "Easy",
    tags: ["Variables"]
  },
  {
    question: "What is the output of print(2 ** 3)?",
    options: ["6", "8", "9", "5"],
    answer: 1,
    explanation: "The ** operator performs exponentiation. 2 raised to 3 is 8.",
    difficulty: "Easy",
    tags: ["Operators"]
  },
  {
    question: "Which data type stores True or False values?",
    options: ["int", "str", "bool", "float"],
    answer: 2,
    explanation: "The bool data type represents Boolean values True and False.",
    difficulty: "Easy",
    tags: ["Data Types"]
  },
  {
    question: "Which symbol is used for a single-line comment in Python?",
    options: ["//", "#", "/*", "--"],
    answer: 1,
    explanation: "Python uses # to begin a single-line comment.",
    difficulty: "Easy",
    tags: ["Syntax"]
  },
  {
    question: "Which function displays output in Python?",
    options: ["display()", "echo()", "print()", "write()"],
    answer: 2,
    explanation: "The print() function displays text and values in the output.",
    difficulty: "Easy",
    tags: ["Functions"]
  },
  {
    question: "Which collection stores ordered and changeable items?",
    options: ["Tuple", "List", "Set", "Frozen set"],
    answer: 1,
    explanation: "Lists maintain order and allow their elements to be modified.",
    difficulty: "Easy",
    tags: ["Lists", "Collections"]
  },
  {
    question: "What is the index of the first element in a Python list?",
    options: ["1", "-1", "0", "Depends on the list"],
    answer: 2,
    explanation: "Python uses zero-based indexing, so the first element has index 0.",
    difficulty: "Easy",
    tags: ["Lists", "Indexing"]
  },
  {
    question: "Which operator checks equality between two values?",
    options: ["=", "==", "!=", "==="],
    answer: 1,
    explanation: "The == operator compares two values for equality. A single = assigns a value.",
    difficulty: "Easy",
    tags: ["Operators"]
  },
  {
    question: "Which keyword is used for a conditional branch?",
    options: ["when", "if", "case", "check"],
    answer: 1,
    explanation: "The if keyword executes a block when its condition is true.",
    difficulty: "Easy",
    tags: ["Conditionals"]
  },
  {
    question: "What does len([10, 20, 30]) return?",
    options: ["2", "3", "30", "10"],
    answer: 1,
    explanation: "len() returns the number of elements in the list, which is 3.",
    difficulty: "Easy",
    tags: ["Built-in Functions"]
  },
  {
    question: "Which loop is commonly used to iterate over a sequence?",
    options: ["repeat", "foreach", "for", "loop"],
    answer: 2,
    explanation: "A for loop iterates over items in an iterable such as a list or string.",
    difficulty: "Easy",
    tags: ["Loops"]
  },
  {
    question: "Which method adds an item to the end of a list?",
    options: ["insert_end()", "append()", "add_last()", "push()"],
    answer: 1,
    explanation: "The append() method adds one item to the end of a list.",
    difficulty: "Easy",
    tags: ["Lists", "Methods"]
  },
  {
    question: "Which value represents the absence of a value in Python?",
    options: ["undefined", "null", "None", "empty"],
    answer: 2,
    explanation: "None is Python's special object used to represent the absence of a value.",
    difficulty: "Easy",
    tags: ["None", "Basics"]
  },

  // =====================================
  // MEDIUM – 13 QUESTIONS
  // =====================================

  {
    question: "What is the output of [x * 2 for x in range(3)]?",
    options: ["[0, 1, 2]", "[0, 2, 4]", "[2, 4, 6]", "[1, 2, 3]"],
    answer: 1,
    explanation: "range(3) produces 0, 1, 2. Multiplying each value by 2 gives [0, 2, 4].",
    difficulty: "Medium",
    tags: ["List Comprehension"]
  },
  {
    question: "What is the output of bool([])?",
    options: ["True", "False", "None", "Error"],
    answer: 1,
    explanation: "An empty list is considered falsy in Python.",
    difficulty: "Medium",
    tags: ["Boolean", "Collections"]
  },
  {
    question: "What does the enumerate() function provide?",
    options: [
      "Only values",
      "Only indexes",
      "Index-value pairs",
      "Sorted values"
    ],
    answer: 2,
    explanation: "enumerate() returns an iterator of index-value pairs.",
    difficulty: "Medium",
    tags: ["Built-in Functions", "Iteration"]
  },
  {
    question: "Which statement correctly handles an exception?",
    options: [
      "if-except",
      "try-except",
      "catch-throw",
      "error-handle"
    ],
    answer: 1,
    explanation: "Python uses try and except blocks to handle exceptions.",
    difficulty: "Medium",
    tags: ["Exception Handling"]
  },
  {
    question: "What is the result of 'Python'[1:4]?",
    options: ["Pyt", "yth", "tho", "ytho"],
    answer: 1,
    explanation: "Slicing includes the start index and excludes the end index, producing 'yth'.",
    difficulty: "Medium",
    tags: ["Strings", "Slicing"]
  },
  {
    question: "What is the main purpose of a Python dictionary?",
    options: [
      "Store only unique values",
      "Store key-value pairs",
      "Store ordered characters only",
      "Perform mathematical calculations"
    ],
    answer: 1,
    explanation: "A dictionary stores mappings between unique keys and associated values.",
    difficulty: "Medium",
    tags: ["Dictionaries"]
  },
  {
    question: "What does the zip() function do?",
    options: [
      "Compresses files",
      "Combines iterables element by element",
      "Sorts multiple lists",
      "Removes duplicate values"
    ],
    answer: 1,
    explanation: "zip() combines corresponding elements from multiple iterables into tuples.",
    difficulty: "Medium",
    tags: ["Iteration", "Built-in Functions"]
  },
  {
    question: "What is the output of list(range(2, 10, 3))?",
    options: [
      "[2, 5, 8]",
      "[2, 3, 4]",
      "[2, 5, 8, 10]",
      "[3, 6, 9]"
    ],
    answer: 0,
    explanation: "The range starts at 2, increments by 3, and stops before 10.",
    difficulty: "Medium",
    tags: ["Range", "Loops"]
  },
  {
    question: "Which keyword allows a function to modify a variable in the enclosing function scope?",
    options: ["global", "static", "nonlocal", "outer"],
    answer: 2,
    explanation: "The nonlocal keyword refers to a variable in the nearest enclosing function scope.",
    difficulty: "Medium",
    tags: ["Scope", "Functions"]
  },
  {
    question: "What is the purpose of __init__ in a Python class?",
    options: [
      "Destroy an object",
      "Initialize a new object's attributes",
      "Import a module",
      "Create a loop"
    ],
    answer: 1,
    explanation: "__init__ is an initializer method called when an instance is created.",
    difficulty: "Medium",
    tags: ["OOP", "Classes"]
  },
  {
    question: "Which statement creates a generator expression?",
    options: [
      "[x * x for x in range(5)]",
      "{x * x for x in range(5)}",
      "(x * x for x in range(5))",
      "{x: x * x for x in range(5)}"
    ],
    answer: 2,
    explanation: "Parentheses around a comprehension expression create a generator expression.",
    difficulty: "Medium",
    tags: ["Generators"]
  },
  {
    question: "What is the output of 'hello'.upper()?",
    options: ["Hello", "HELLO", "hello", "hELLO"],
    answer: 1,
    explanation: "The upper() string method returns a new string with uppercase letters.",
    difficulty: "Medium",
    tags: ["Strings", "Methods"]
  },
  {
    question: "What does the with statement commonly help manage?",
    options: [
      "Conditional statements",
      "Context-managed resources",
      "Class inheritance",
      "List indexing"
    ],
    answer: 1,
    explanation: "The with statement manages resources such as files and ensures cleanup through context managers.",
    difficulty: "Medium",
    tags: ["Context Managers", "Files"]
  },

  // =====================================
  // HARD – 13 QUESTIONS
  // =====================================

  {
    question: "What is the output of this code? x = [1, 2]; y = x; y.append(3); print(x)",
    options: ["[1, 2]", "[1, 2, 3]", "[3]", "Error"],
    answer: 1,
    explanation: "Both x and y refer to the same list object. Appending through y also changes the list seen by x.",
    difficulty: "Hard",
    tags: ["References", "Mutability"]
  },
  {
    question: "What is the output of list(map(lambda x: x + 1, [1, 2, 3]))?",
    options: ["[1, 2, 3]", "[2, 3, 4]", "[1, 3, 5]", "Error"],
    answer: 1,
    explanation: "map() applies the lambda function to every element, adding one to each value.",
    difficulty: "Hard",
    tags: ["Lambda", "Map"]
  },
  {
    question: "Which data structure is used internally for Python's set membership lookup on average?",
    options: ["Linked list", "Hash table", "Binary tree", "Stack"],
    answer: 1,
    explanation: "Python sets use hash-based storage, giving average-case constant-time membership checks.",
    difficulty: "Hard",
    tags: ["Sets", "Hashing"]
  },
  {
    question: "What is the average time complexity of dictionary key lookup?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: 0,
    explanation: "Dictionary lookups are average O(1) because Python dictionaries use hash tables.",
    difficulty: "Hard",
    tags: ["Dictionaries", "Complexity"]
  },
  {
    question: "What is a closure in Python?",
    options: [
      "A function that always returns None",
      "A function retaining access to variables from its enclosing scope",
      "A class without methods",
      "A loop inside another loop"
    ],
    answer: 1,
    explanation: "A closure is a function that remembers variables from its enclosing lexical scope even after that scope has finished executing.",
    difficulty: "Hard",
    tags: ["Closures", "Functions"]
  },
  {
    question: "Which method is used to customize the behavior of the + operator for a class?",
    options: ["__add__", "__plus__", "__sum__", "__concat__"],
    answer: 0,
    explanation: "The __add__ special method defines how the + operator behaves for class instances.",
    difficulty: "Hard",
    tags: ["Operator Overloading", "OOP"]
  },
  {
    question: "What is the purpose of functools.lru_cache?",
    options: [
      "Sort function results",
      "Cache function results based on arguments",
      "Run a function asynchronously",
      "Convert a function into a class"
    ],
    answer: 1,
    explanation: "lru_cache memoizes function results so repeated calls with the same hashable arguments can reuse cached results.",
    difficulty: "Hard",
    tags: ["Caching", "Decorators"]
  },
  {
    question: "What is the output of the expression all([True, 1, 'x'])?",
    options: ["False", "True", "None", "TypeError"],
    answer: 1,
    explanation: "All three values are truthy, so all() returns True.",
    difficulty: "Hard",
    tags: ["Built-in Functions", "Boolean"]
  },
  {
    question: "Which statement about Python's Global Interpreter Lock in standard CPython builds is correct?",
    options: [
      "It allows only one thread to execute Python bytecode at a time",
      "It prevents all I/O operations",
      "It makes every Python program single-threaded",
      "It guarantees parallel execution of CPU-bound threads"
    ],
    answer: 0,
    explanation: "In standard GIL-enabled CPython builds, the GIL generally allows only one thread at a time to execute Python bytecode, though threads can overlap during I/O.",
    difficulty: "Hard",
    tags: ["Concurrency", "GIL"]
  },
  {
    question: "What is the output of this expression: [1, 2, 3][::-1]?",
    options: ["[1, 2, 3]", "[3, 2, 1]", "[2, 1]", "Error"],
    answer: 1,
    explanation: "A slice step of -1 traverses the sequence in reverse order.",
    difficulty: "Hard",
    tags: ["Slicing", "Lists"]
  },
  {
    question: "What does the __slots__ declaration commonly help reduce?",
    options: [
      "Function call depth",
      "Per-instance attribute storage overhead",
      "Loop execution time in all cases",
      "The number of class methods"
    ],
    answer: 1,
    explanation: "__slots__ can avoid the automatic per-instance __dict__ and reduce memory overhead for instances with a fixed set of attributes.",
    difficulty: "Hard",
    tags: ["Memory", "OOP"]
  },
  {
    question: "What is the main difference between a shallow copy and a deep copy?",
    options: [
      "A shallow copy recursively copies all nested objects",
      "A deep copy copies nested objects recursively",
      "They are always identical",
      "A deep copy only copies immutable values"
    ],
    answer: 1,
    explanation: "A deep copy recursively copies nested objects, while a shallow copy creates a new outer object but retains references to nested objects.",
    difficulty: "Hard",
    tags: ["Copying", "Memory"]
  },
  {
    question: "Which exception is raised when an iterator has no more items?",
    options: [
      "IndexError",
      "StopIteration",
      "KeyError",
      "RuntimeError"
    ],
    answer: 1,
    explanation: "StopIteration signals that an iterator has no further values.",
    difficulty: "Hard",
    tags: ["Iterators", "Exceptions"]
  }
];
