
import type { QuestionSeed } from "./pythonQuestions.js";
import { pythonQuestions } from "./pythonQuestions.js";

export const allQuestions: Record<string, QuestionSeed[]> = {
  "Python Programming": pythonQuestions,

  
"Java Programming": [
  {
    question: "Which keyword declares a class in Java?",
    options: ["class", "struct", "define", "object"],
    answer: 0,
    explanation: "The class keyword declares a Java class.",
    difficulty: "Easy",
    tags: ["Java Basics"]
  },
  {
    question: "Which method is the standard entry point of a Java application?",
    options: ["start()", "main()", "run()", "init()"],
    answer: 1,
    explanation: "The main method is the standard application entry point.",
    difficulty: "Easy",
    tags: ["Java Basics"]
  },
  {
    question: "Which is not a primitive Java data type?",
    options: ["int", "char", "String", "boolean"],
    answer: 2,
    explanation: "String is a reference type, not a primitive type.",
    difficulty: "Easy",
    tags: ["Data Types"]
  },
  {
    question: "Which keyword creates an object?",
    options: ["create", "new", "this", "class"],
    answer: 1,
    explanation: "The new keyword creates an object and invokes its constructor.",
    difficulty: "Easy",
    tags: ["Objects"]
  },
  {
    question: "Which operator compares primitive values for equality?",
    options: ["=", "==", "===", "!="],
    answer: 1,
    explanation: "The == operator compares primitive values for equality.",
    difficulty: "Easy",
    tags: ["Operators"]
  },
  {
    question: "Which loop executes at least once?",
    options: ["for", "while", "do-while", "foreach"],
    answer: 2,
    explanation: "A do-while loop evaluates its condition after executing the body.",
    difficulty: "Easy",
    tags: ["Loops"]
  },
  {
    question: "Which keyword prevents reassignment of a variable?",
    options: ["static", "final", "const", "fixed"],
    answer: 1,
    explanation: "A final variable can be assigned only once.",
    difficulty: "Easy",
    tags: ["Keywords"]
  },
  {
    question: "What is the default value of an instance int field?",
    options: ["1", "null", "0", "-1"],
    answer: 2,
    explanation: "Instance fields of type int are initialized to zero by default.",
    difficulty: "Easy",
    tags: ["Variables"]
  },
  {
    question: "Which symbol terminates most Java statements?",
    options: [".", ":", ";", ","],
    answer: 2,
    explanation: "Most Java statements end with a semicolon.",
    difficulty: "Easy",
    tags: ["Syntax"]
  },
  {
    question: "Which package is automatically imported?",
    options: ["java.util", "java.io", "java.lang", "java.net"],
    answer: 2,
    explanation: "Java automatically makes java.lang available.",
    difficulty: "Easy",
    tags: ["Packages"]
  },
  {
    question: "Which method returns the length of a String?",
    options: ["size()", "length()", "count()", "getLength()"],
    answer: 1,
    explanation: "String.length() returns the number of UTF-16 code units.",
    difficulty: "Easy",
    tags: ["Strings"]
  },
  {
    question: "Which method compares String contents?",
    options: ["==", "compare", "equals()", "same()"],
    answer: 2,
    explanation: "equals() compares String contents.",
    difficulty: "Easy",
    tags: ["Strings"]
  },
  {
    question: "Which access modifier allows access from anywhere?",
    options: ["private", "protected", "public", "default"],
    answer: 2,
    explanation: "The public modifier allows access wherever the containing type is accessible.",
    difficulty: "Easy",
    tags: ["Access Modifiers"]
  },
  {
    question: "Which keyword supports class inheritance?",
    options: ["implements", "extends", "inherits", "super"],
    answer: 1,
    explanation: "A Java class uses extends to inherit another class.",
    difficulty: "Easy",
    tags: ["Inheritance"]
  },
  {
    question: "Which keyword declares interface implementation?",
    options: ["extends", "implements", "interface", "instanceof"],
    answer: 1,
    explanation: "A class uses implements to implement an interface.",
    difficulty: "Easy",
    tags: ["Interfaces"]
  },
  {
    question: "What is method overloading?",
    options: [
      "Same method name with different parameter lists",
      "Two classes with the same name",
      "Changing only the return type",
      "Calling a method recursively"
    ],
    answer: 0,
    explanation: "Overloaded methods share a name but have different parameter lists.",
    difficulty: "Medium",
    tags: ["Methods", "Polymorphism"]
  },
  {
    question: "What is method overriding?",
    options: [
      "Creating a method with a new name",
      "Providing a subclass implementation of an inherited method",
      "Creating multiple constructors",
      "Making a method private"
    ],
    answer: 1,
    explanation: "Overriding allows a subclass to provide its own implementation of an inherited method.",
    difficulty: "Medium",
    tags: ["Inheritance"]
  },
  {
    question: "Which keyword refers to the current object?",
    options: ["self", "this", "current", "super"],
    answer: 1,
    explanation: "this refers to the current object instance.",
    difficulty: "Medium",
    tags: ["Objects"]
  },
  {
    question: "What does super refer to?",
    options: [
      "Current method",
      "Superclass members and constructors",
      "Static variables only",
      "Main class"
    ],
    answer: 1,
    explanation: "super accesses superclass constructors and members.",
    difficulty: "Medium",
    tags: ["Inheritance"]
  },
  {
    question: "Which exception occurs during integer division by zero?",
    options: [
      "NullPointerException",
      "ArithmeticException",
      "IOException",
      "ClassNotFoundException"
    ],
    answer: 1,
    explanation: "Integer division by zero throws ArithmeticException.",
    difficulty: "Medium",
    tags: ["Exceptions"]
  },
  {
    question: "Which block handles an exception?",
    options: ["try", "catch", "throw", "final"],
    answer: 1,
    explanation: "A catch block handles exceptions from its associated try block.",
    difficulty: "Medium",
    tags: ["Exceptions"]
  },
  {
    question: "Which collection prevents duplicate elements?",
    options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
    answer: 2,
    explanation: "HashSet stores unique elements according to equality and hashing rules.",
    difficulty: "Medium",
    tags: ["Collections"]
  },
  {
    question: "Which collection stores key-value pairs?",
    options: ["ArrayList", "HashMap", "HashSet", "Queue"],
    answer: 1,
    explanation: "HashMap stores key-value mappings.",
    difficulty: "Medium",
    tags: ["Collections"]
  },
  {
    question: "What is the first index of a Java array?",
    options: ["-1", "0", "1", "Depends on size"],
    answer: 1,
    explanation: "Java arrays use zero-based indexing.",
    difficulty: "Medium",
    tags: ["Arrays"]
  },
  {
    question: "Which keyword declares a class-level method?",
    options: ["final", "static", "abstract", "volatile"],
    answer: 1,
    explanation: "Static methods belong to the class rather than an individual instance.",
    difficulty: "Medium",
    tags: ["Static Methods"]
  },
  {
    question: "What is the purpose of a constructor?",
    options: [
      "Destroy an object",
      "Initialize a new object",
      "Import a package",
      "Compile a class"
    ],
    answer: 1,
    explanation: "Constructors initialize objects when they are created.",
    difficulty: "Medium",
    tags: ["Constructors"]
  },
  {
    question: "Which interface defines a task suitable for thread execution?",
    options: ["Serializable", "Runnable", "Comparable", "Cloneable"],
    answer: 1,
    explanation: "Runnable defines the run() method for a task.",
    difficulty: "Medium",
    tags: ["Multithreading"]
  },
  {
    question: "What does break do inside a loop?",
    options: [
      "Skips an iteration",
      "Terminates the nearest loop",
      "Restarts the loop",
      "Pauses execution"
    ],
    answer: 1,
    explanation: "break exits the nearest enclosing loop or switch.",
    difficulty: "Medium",
    tags: ["Control Flow"]
  },
  {
    question: "What does continue do inside a loop?",
    options: [
      "Terminates the program",
      "Exits the loop",
      "Skips the rest of the current iteration",
      "Repeats the previous iteration"
    ],
    answer: 2,
    explanation: "continue skips the remaining statements in the current iteration.",
    difficulty: "Medium",
    tags: ["Control Flow"]
  },
  {
    question: "Which class provides a mutable string sequence?",
    options: ["String", "StringBuilder", "Character", "StringReader"],
    answer: 1,
    explanation: "StringBuilder allows modification of a character sequence.",
    difficulty: "Medium",
    tags: ["Strings"]
  },
  {
    question: "Which statement about abstract classes is correct?",
    options: [
      "They can always be instantiated",
      "They may contain abstract and concrete methods",
      "They cannot have constructors",
      "They contain only static methods"
    ],
    answer: 1,
    explanation: "An abstract class can contain both implemented and abstract methods.",
    difficulty: "Medium",
    tags: ["Abstraction"]
  },
  {
    question: "Which annotation indicates intended method overriding?",
    options: ["@Static", "@Override", "@Inherited", "@Method"],
    answer: 1,
    explanation: "@Override lets the compiler verify the overriding declaration.",
    difficulty: "Medium",
    tags: ["Annotations"]
  },
  {
    question: "What is autoboxing?",
    options: [
      "Converting an object into a String",
      "Automatically converting a primitive into its wrapper type",
      "Converting a class into an interface",
      "Sorting an array automatically"
    ],
    answer: 1,
    explanation: "Autoboxing converts a primitive value into its corresponding wrapper object.",
    difficulty: "Medium",
    tags: ["Wrapper Classes"]
  },
  {
    question: "Which statement about HashMap iteration order is correct?",
    options: [
      "It always preserves insertion order",
      "It always sorts keys",
      "It does not guarantee a particular order",
      "It permits duplicate keys"
    ],
    answer: 2,
    explanation: "HashMap does not guarantee a specific iteration order.",
    difficulty: "Medium",
    tags: ["Collections"]
  },
  {
    question: "What is the average time complexity of array element access by index?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 0,
    explanation: "Array indexing provides constant-time access.",
    difficulty: "Hard",
    tags: ["Arrays", "Complexity"]
  },
  {
    question: "Which statement describes Java parameter passing?",
    options: [
      "Objects are passed by reference",
      "Java always passes copies of values, including object references",
      "Primitive values are passed by reference",
      "Java selects the mechanism at runtime"
    ],
    answer: 1,
    explanation: "Java is always pass-by-value. For objects, the copied value is the reference.",
    difficulty: "Hard",
    tags: ["Memory Model"]
  },
  {
    question: "What can unsynchronized concurrent updates to shared mutable data cause?",
    options: [
      "Automatic compiler correction",
      "Race conditions",
      "Automatic serialization",
      "Daemon thread conversion"
    ],
    answer: 1,
    explanation: "Unsynchronized concurrent access can cause race conditions and visibility problems.",
    difficulty: "Hard",
    tags: ["Concurrency"]
  },
  {
    question: "What does volatile primarily provide?",
    options: [
      "Atomicity of every compound operation",
      "Visibility and ordering guarantees for variable reads and writes",
      "Immutability",
      "Heap allocation"
    ],
    answer: 1,
    explanation: "volatile provides visibility and ordering guarantees but does not make count++ atomic.",
    difficulty: "Hard",
    tags: ["Concurrency"]
  },
  {
    question: "What is the main purpose of ExecutorService?",
    options: [
      "Replace Java classes",
      "Manage asynchronous tasks and thread execution",
      "Compile Java source",
      "Serialize database tables"
    ],
    answer: 1,
    explanation: "ExecutorService separates task submission from thread management.",
    difficulty: "Hard",
    tags: ["Concurrency"]
  },
  {
    question: "What is type erasure in Java generics?",
    options: [
      "Creating runtime classes for every generic type",
      "Removing most generic type information during compilation",
      "Converting all objects into primitives",
      "Processing types during garbage collection"
    ],
    answer: 1,
    explanation: "Java implements generics primarily through type erasure.",
    difficulty: "Hard",
    tags: ["Generics"]
  },
  {
    question: "Which statement about checked exceptions is correct?",
    options: [
      "They must be caught or declared",
      "They cannot be thrown",
      "They are subclasses of Error",
      "The compiler ignores them"
    ],
    answer: 0,
    explanation: "Checked exceptions must be handled or declared using throws.",
    difficulty: "Hard",
    tags: ["Exceptions"]
  },
  {
    question: "Which statement about Java records is correct?",
    options: [
      "They are concise data-carrier classes",
      "They must extend another record",
      "They cannot have methods",
      "They are always mutable"
    ],
    answer: 0,
    explanation: "Records provide concise data-carrier declarations with generated members.",
    difficulty: "Hard",
    tags: ["Modern Java"]
  }
],

 
"C Programming": [
  {
    question: "Who developed the C programming language?",
    options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 1,
    explanation: "Dennis Ritchie developed C at Bell Labs.",
    difficulty: "Easy",
    tags: ["C Basics"]
  },
  {
    question: "Which symbol ends most C statements?",
    options: [".", ";", ":", ","],
    answer: 1,
    explanation: "Most C statements end with a semicolon.",
    difficulty: "Easy",
    tags: ["Syntax"]
  },
  {
    question: "Which function is the usual entry point of a C program?",
    options: ["start()", "main()", "run()", "init()"],
    answer: 1,
    explanation: "Execution of a hosted C program begins in main.",
    difficulty: "Easy",
    tags: ["Functions"]
  },
  {
    question: "Which header declares printf()?",
    options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
    answer: 2,
    explanation: "stdio.h declares standard input/output functions such as printf.",
    difficulty: "Easy",
    tags: ["Header Files"]
  },
  {
    question: "Which format specifier is commonly used to print an int?",
    options: ["%f", "%c", "%d", "%s"],
    answer: 2,
    explanation: "%d is commonly used for decimal integer output.",
    difficulty: "Easy",
    tags: ["Input Output"]
  },
  {
    question: "Which data type stores a single character?",
    options: ["int", "char", "float", "double"],
    answer: 1,
    explanation: "The char type represents a character value.",
    difficulty: "Easy",
    tags: ["Data Types"]
  },
  {
    question: "Which operator obtains the address of a variable?",
    options: ["*", "&", "%", "#"],
    answer: 1,
    explanation: "The unary & operator obtains an object's address.",
    difficulty: "Easy",
    tags: ["Pointers"]
  },
  {
    question: "Which operator dereferences a pointer?",
    options: ["&", "*", "->", "."],
    answer: 1,
    explanation: "The unary * operator accesses the object pointed to by a pointer.",
    difficulty: "Easy",
    tags: ["Pointers"]
  },
  {
    question: "Array indexing in C starts at which value?",
    options: ["-1", "0", "1", "2"],
    answer: 1,
    explanation: "The first element of a C array has index zero.",
    difficulty: "Easy",
    tags: ["Arrays"]
  },
  {
    question: "Which loop checks its condition before executing its body?",
    options: ["do-while", "while", "Both always execute once", "Neither"],
    answer: 1,
    explanation: "A while loop checks its condition before each iteration.",
    difficulty: "Easy",
    tags: ["Loops"]
  },
  {
    question: "Which loop is commonly used when the iteration count is known?",
    options: ["for", "goto", "switch", "if"],
    answer: 0,
    explanation: "A for loop conveniently groups initialization, condition and update.",
    difficulty: "Easy",
    tags: ["Loops"]
  },
  {
    question: "Which keyword declares a constant-qualified object?",
    options: ["fixed", "constant", "const", "final"],
    answer: 2,
    explanation: "The const qualifier prevents modification through that qualified lvalue.",
    difficulty: "Easy",
    tags: ["Keywords"]
  },
  {
    question: "Which function reads formatted input from standard input?",
    options: ["printf()", "scanf()", "puts()", "putchar()"],
    answer: 1,
    explanation: "scanf reads formatted input from the standard input stream.",
    difficulty: "Easy",
    tags: ["Input Output"]
  },
  {
    question: "Which header provides strlen()?",
    options: ["stdio.h", "stdlib.h", "string.h", "ctype.h"],
    answer: 2,
    explanation: "string.h declares string handling functions such as strlen.",
    difficulty: "Easy",
    tags: ["Strings"]
  },
  {
    question: "Which keyword returns a value from a function?",
    options: ["break", "return", "continue", "exit"],
    answer: 1,
    explanation: "return ends a function and optionally supplies a result.",
    difficulty: "Easy",
    tags: ["Functions"]
  },
  {
    question: "What is a pointer in C?",
    options: ["A loop", "A variable that stores an address", "A keyword", "A header file"],
    answer: 1,
    explanation: "A pointer stores the address of an object or function, subject to its pointer type.",
    difficulty: "Medium",
    tags: ["Pointers"]
  },
  {
    question: "Which function allocates memory dynamically?",
    options: ["printf()", "malloc()", "strlen()", "fopen()"],
    answer: 1,
    explanation: "malloc requests a block of dynamically allocated memory.",
    difficulty: "Medium",
    tags: ["Dynamic Memory"]
  },
  {
    question: "Which function releases memory allocated dynamically?",
    options: ["delete()", "remove()", "free()", "clear()"],
    answer: 2,
    explanation: "free releases a dynamically allocated block when it is no longer needed.",
    difficulty: "Medium",
    tags: ["Dynamic Memory"]
  },
  {
    question: "What does sizeof return?",
    options: ["Number of array elements", "Size in bytes", "Memory address", "Number of bits always"],
    answer: 1,
    explanation: "sizeof yields the size in bytes of a type or object.",
    difficulty: "Medium",
    tags: ["Operators"]
  },
  {
    question: "Which operator accesses a structure member through a structure pointer?",
    options: [".", "->", "::", "&"],
    answer: 1,
    explanation: "The -> operator accesses a member through a pointer to a structure or union.",
    difficulty: "Medium",
    tags: ["Structures"]
  },
  {
    question: "Which keyword defines a user-defined structure type?",
    options: ["record", "struct", "class", "object"],
    answer: 1,
    explanation: "struct declares a structure type in C.",
    difficulty: "Medium",
    tags: ["Structures"]
  },
  {
    question: "What does recursion mean?",
    options: ["A loop only", "A function calling itself", "A pointer operation", "A file operation"],
    answer: 1,
    explanation: "Recursion occurs when a function invokes itself directly or indirectly.",
    difficulty: "Medium",
    tags: ["Functions"]
  },
  {
    question: "What is the purpose of a header file?",
    options: ["Store executable output", "Provide declarations and macros", "Run the program", "Allocate stack memory"],
    answer: 1,
    explanation: "Header files commonly contain declarations, macros and type definitions shared across source files.",
    difficulty: "Medium",
    tags: ["Preprocessor"]
  },
  {
    question: "Which preprocessor directive includes a header?",
    options: ["#define", "#include", "#ifdef", "#pragma"],
    answer: 1,
    explanation: "#include directs the preprocessor to include another file's contents.",
    difficulty: "Medium",
    tags: ["Preprocessor"]
  },
  {
    question: "What is the purpose of break in a switch statement?",
    options: ["Skip a case only", "Exit the switch", "Restart the switch", "Return from main"],
    answer: 1,
    explanation: "break exits the switch statement and prevents fall-through to subsequent cases.",
    difficulty: "Medium",
    tags: ["Control Flow"]
  },
  {
    question: "Which storage class gives a local variable static storage duration?",
    options: ["auto", "register", "static", "extern"],
    answer: 2,
    explanation: "A local static variable retains its stored value between function calls.",
    difficulty: "Medium",
    tags: ["Storage Classes"]
  },
  {
    question: "What is a NULL pointer?",
    options: ["A pointer to address zero by definition", "A pointer guaranteed not to compare equal to any valid object pointer", "An uninitialized pointer", "A pointer to a string"],
    answer: 1,
    explanation: "A null pointer is a special pointer value that compares unequal to a pointer to any object or function.",
    difficulty: "Medium",
    tags: ["Pointers"]
  },
  {
    question: "Which function compares two null-terminated strings?",
    options: ["strcpy()", "strcat()", "strcmp()", "strlen()"],
    answer: 2,
    explanation: "strcmp compares two strings lexicographically.",
    difficulty: "Medium",
    tags: ["Strings"]
  },
  {
    question: "Which function opens a file?",
    options: ["fopen()", "fread()", "fclose()", "fprintf()"],
    answer: 0,
    explanation: "fopen opens a file and returns a FILE pointer on success.",
    difficulty: "Medium",
    tags: ["File Handling"]
  },
  {
    question: "Which function closes an open file stream?",
    options: ["fopen()", "fclose()", "fwrite()", "feof()"],
    answer: 1,
    explanation: "fclose closes a file stream and flushes buffered output.",
    difficulty: "Medium",
    tags: ["File Handling"]
  },
  {
    question: "What is the result of using an uninitialized automatic local variable?",
    options: ["Always zero", "Indeterminate value", "Always NULL", "Compile-time constant"],
    answer: 1,
    explanation: "An uninitialized automatic local variable has an indeterminate value.",
    difficulty: "Medium",
    tags: ["Memory"]
  },
  {
    question: "Which statement about arrays and pointers in C is correct?",
    options: ["They are identical types", "An array expression often converts to a pointer to its first element", "Arrays can be reassigned", "Pointers cannot point to array elements"],
    answer: 1,
    explanation: "In many expressions, an array expression converts to a pointer to its first element, with exceptions such as sizeof and unary &.",
    difficulty: "Medium",
    tags: ["Arrays", "Pointers"]
  },
  {
    question: "What does the volatile qualifier indicate?",
    options: ["The object is constant", "The object may change in ways unknown to the implementation", "The object is always atomic", "The object is stored only in a register"],
    answer: 1,
    explanation: "volatile informs the implementation that accesses are significant and the value may change outside ordinary program flow.",
    difficulty: "Medium",
    tags: ["Qualifiers"]
  },
  {
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n squared)"],
    answer: 1,
    explanation: "Binary search halves the remaining search interval at each step.",
    difficulty: "Hard",
    tags: ["Algorithms", "Complexity"]
  },
  {
    question: "What happens when a program accesses an array outside its bounds in C?",
    options: ["The array automatically expands", "Undefined behavior", "The compiler always stops execution", "The value becomes zero"],
    answer: 1,
    explanation: "Out-of-bounds array access results in undefined behavior.",
    difficulty: "Hard",
    tags: ["Arrays", "Undefined Behavior"]
  },
  {
    question: "What is a memory leak?",
    options: ["Reading a file twice", "Allocated memory that is no longer reachable and has not been freed", "A syntax error", "An invalid function declaration"],
    answer: 1,
    explanation: "A memory leak occurs when dynamically allocated memory is no longer needed but is not released.",
    difficulty: "Hard",
    tags: ["Memory Management"]
  },
  {
    question: "What is the purpose of pointer arithmetic?",
    options: ["Modify a pointer's pointed-to value only", "Move between elements of an array object", "Convert pointers to strings", "Allocate memory automatically"],
    answer: 1,
    explanation: "Pointer arithmetic scales by the size of the pointed-to type and is defined within an array object and one past its end.",
    difficulty: "Hard",
    tags: ["Pointers"]
  },
  {
    question: "What does a function pointer store?",
    options: ["An integer result", "The address of a function", "The size of a function", "A structure member"],
    answer: 1,
    explanation: "A function pointer can refer to a function with a compatible function type.",
    difficulty: "Hard",
    tags: ["Function Pointers"]
  },
  {
    question: "What is undefined behavior in C?",
    options: ["Behavior fully specified by the standard", "Behavior for which the C standard imposes no requirements", "A warning that always prevents compilation", "A runtime exception with a fixed message"],
    answer: 1,
    explanation: "The C standard imposes no requirements on program behavior after undefined behavior occurs.",
    difficulty: "Hard",
    tags: ["C Standard"]
  },
  {
    question: "What is the main purpose of const when applied to a pointer's pointed-to type?",
    options: ["Prevent changing the pointer address", "Prevent modification through that pointer", "Free the pointed-to memory", "Make the object static"],
    answer: 1,
    explanation: "A pointer to const-qualified data cannot be used to modify the pointed-to object through that pointer.",
    difficulty: "Hard",
    tags: ["Pointers", "Const"]
  },
  {
    question: "Which statement about realloc is correct?",
    options: ["It always expands memory in place", "It may move the allocated block and return a new pointer", "It initializes all bytes to zero", "It releases memory without returning a pointer"],
    answer: 1,
    explanation: "realloc may resize a block in place or move it; the original block remains valid if reallocation fails.",
    difficulty: "Hard",
    tags: ["Dynamic Memory"]
  }
],

"C++ Programming": [
  {
    question: "Who designed the C++ programming language?",
    options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Ken Thompson"],
    answer: 1,
    explanation: "Bjarne Stroustrup created C++ as an extension of C.",
    difficulty: "Easy",
    tags: ["C++ Basics"]
  },
  {
    question: "Which keyword declares a class in C++?",
    options: ["class", "structonly", "object", "define"],
    answer: 0,
    explanation: "The class keyword declares a class type.",
    difficulty: "Easy",
    tags: ["Classes"]
  },
  {
    question: "Which operator is used for scope resolution?",
    options: [".", "->", "::", "&"],
    answer: 2,
    explanation: "The :: operator identifies a name in a particular scope.",
    difficulty: "Easy",
    tags: ["Operators"]
  },
  {
    question: "Which stream is commonly used for standard output?",
    options: ["cin", "cout", "cerrin", "input"],
    answer: 1,
    explanation: "cout is the standard output stream from iostream.",
    difficulty: "Easy",
    tags: ["Input Output"]
  },
  {
    question: "Which stream is commonly used for standard input?",
    options: ["cout", "cin", "cerr", "clog"],
    answer: 1,
    explanation: "cin is the standard input stream.",
    difficulty: "Easy",
    tags: ["Input Output"]
  },
  {
    question: "Which operator inserts data into cout?",
    options: ["<<", ">>", "->", "::"],
    answer: 0,
    explanation: "The insertion operator << sends data to an output stream.",
    difficulty: "Easy",
    tags: ["Streams"]
  },
  {
    question: "Which operator extracts input from cin?",
    options: ["<<", ">>", "==", "&&"],
    answer: 1,
    explanation: "The extraction operator >> reads formatted input from an input stream.",
    difficulty: "Easy",
    tags: ["Streams"]
  },
  {
    question: "Which keyword creates a dynamically allocated object?",
    options: ["malloc", "new", "create", "alloc"],
    answer: 1,
    explanation: "new allocates storage and initializes an object.",
    difficulty: "Easy",
    tags: ["Memory"]
  },
  {
    question: "Which operator releases an object created with scalar new?",
    options: ["free", "remove", "delete", "clear"],
    answer: 2,
    explanation: "delete destroys an object created using scalar new and releases its storage.",
    difficulty: "Easy",
    tags: ["Memory"]
  },
  {
    question: "Which keyword is used to inherit a class?",
    options: ["extends", "inherits", ":", "implements"],
    answer: 2,
    explanation: "C++ uses a colon followed by an access specifier and base class.",
    difficulty: "Easy",
    tags: ["Inheritance"]
  },
  {
    question: "What is a constructor?",
    options: ["A special member function used to initialize objects", "A destructor", "A namespace", "A template"],
    answer: 0,
    explanation: "A constructor initializes an object when it is created.",
    difficulty: "Easy",
    tags: ["Constructors"]
  },
  {
    question: "Which function has the same name as its class and no return type?",
    options: ["Destructor", "Constructor", "Friend", "Virtual"],
    answer: 1,
    explanation: "A constructor has the same name as its class and no declared return type.",
    difficulty: "Easy",
    tags: ["Constructors"]
  },
  {
    question: "Which symbol begins a destructor name?",
    options: ["!", "~", "#", "*"],
    answer: 1,
    explanation: "A destructor name is prefixed with the tilde character.",
    difficulty: "Easy",
    tags: ["Destructors"]
  },
  {
    question: "Which access level is the default for members of a class?",
    options: ["public", "protected", "private", "internal"],
    answer: 2,
    explanation: "Class members are private by default.",
    difficulty: "Easy",
    tags: ["Access Control"]
  },
  {
    question: "Which access level is the default for members of a struct?",
    options: ["private", "protected", "public", "internal"],
    answer: 2,
    explanation: "Struct members are public by default in C++.",
    difficulty: "Easy",
    tags: ["Structures"]
  },
  {
    question: "What is function overloading?",
    options: ["Same name with different parameter lists", "Same function body repeated", "Changing only return type", "Calling a function recursively"],
    answer: 0,
    explanation: "Overloaded functions share a name but have distinguishable parameter lists.",
    difficulty: "Medium",
    tags: ["Functions"]
  },
  {
    question: "What is a virtual function used for?",
    options: ["Compile-time constants", "Runtime polymorphism", "Memory allocation", "File input"],
    answer: 1,
    explanation: "Virtual functions support dynamic dispatch through base-class pointers or references.",
    difficulty: "Medium",
    tags: ["Polymorphism"]
  },
  {
    question: "Which keyword declares a pure virtual function?",
    options: ["virtual = 0", "abstract", "pure", "override = true"],
    answer: 0,
    explanation: "A pure virtual function is declared with = 0.",
    difficulty: "Medium",
    tags: ["Abstraction"]
  },
  {
    question: "What is a namespace used for?",
    options: ["Allocate heap memory", "Organize names and avoid naming conflicts", "Create threads", "Define arrays only"],
    answer: 1,
    explanation: "Namespaces group declarations and help prevent naming collisions.",
    difficulty: "Medium",
    tags: ["Namespaces"]
  },
  {
    question: "Which standard container provides dynamic array behavior?",
    options: ["std::map", "std::vector", "std::set", "std::stack"],
    answer: 1,
    explanation: "std::vector is a resizable contiguous sequence container.",
    difficulty: "Medium",
    tags: ["STL"]
  },
  {
    question: "Which standard container stores unique sorted keys?",
    options: ["std::vector", "std::list", "std::set", "std::queue"],
    answer: 2,
    explanation: "std::set stores unique keys in sorted order.",
    difficulty: "Medium",
    tags: ["STL"]
  },
  {
    question: "What is a template used for?",
    options: ["Generic programming", "File encryption", "Thread scheduling", "Memory cleanup"],
    answer: 0,
    explanation: "Templates allow functions and classes to work with parameterized types.",
    difficulty: "Medium",
    tags: ["Templates"]
  },
  {
    question: "Which header declares std::string?",
    options: ["<iostream>", "<string>", "<vector>", "<cstring>"],
    answer: 1,
    explanation: "The <string> header declares the standard std::string class.",
    difficulty: "Medium",
    tags: ["Strings"]
  },
  {
    question: "What does the const member function guarantee about the object?",
    options: ["It cannot be called", "It cannot modify non-mutable data members through this", "It destroys the object", "It makes every member static"],
    answer: 1,
    explanation: "A const member function cannot modify ordinary non-mutable members through the implicit object parameter.",
    difficulty: "Medium",
    tags: ["Const Correctness"]
  },
  {
    question: "Which cast is generally preferred for a checked downcast in a polymorphic hierarchy?",
    options: ["static_cast", "reinterpret_cast", "dynamic_cast", "const_cast"],
    answer: 2,
    explanation: "dynamic_cast performs a runtime-checked downcast for polymorphic types.",
    difficulty: "Medium",
    tags: ["Type Casting"]
  },
  {
    question: "What is the purpose of std::unique_ptr?",
    options: ["Shared ownership", "Exclusive ownership of a dynamically allocated object", "Manual array sorting", "Thread locking"],
    answer: 1,
    explanation: "unique_ptr represents exclusive ownership and releases its resource automatically.",
    difficulty: "Medium",
    tags: ["Smart Pointers"]
  },
  {
    question: "What does std::shared_ptr provide?",
    options: ["Reference-counted shared ownership", "Exclusive ownership only", "Raw memory without cleanup", "Compile-time polymorphism"],
    answer: 0,
    explanation: "shared_ptr manages an object through shared ownership using a reference count.",
    difficulty: "Medium",
    tags: ["Smart Pointers"]
  },
  {
    question: "What is RAII?",
    options: ["Resource Acquisition Is Initialization", "Runtime Array Access Interface", "Random Allocation Inheritance Index", "Resource Access Inheritance Implementation"],
    answer: 0,
    explanation: "RAII ties resource lifetime to object lifetime, enabling automatic cleanup.",
    difficulty: "Medium",
    tags: ["Resource Management"]
  },
  {
    question: "Which keyword prevents a virtual method from being overridden further?",
    options: ["static", "final", "sealed", "const"],
    answer: 1,
    explanation: "The final specifier prevents further overriding of a virtual function.",
    difficulty: "Medium",
    tags: ["Inheritance"]
  },
  {
    question: "Which feature allows a derived class to reuse a base class interface?",
    options: ["Inheritance", "Preprocessing", "Tokenization", "Linking"],
    answer: 0,
    explanation: "Inheritance enables derived classes to extend or specialize base-class behavior.",
    difficulty: "Medium",
    tags: ["Inheritance"]
  },
  {
    question: "What is the output type of sizeof?",
    options: ["int", "long", "std::size_t", "float"],
    answer: 2,
    explanation: "sizeof produces a value of type std::size_t.",
    difficulty: "Medium",
    tags: ["Operators"]
  },
  {
    question: "Which operation is used to access a member through an object pointer?",
    options: [".", "->", "::", "&"],
    answer: 1,
    explanation: "The arrow operator accesses a member through a pointer to an object.",
    difficulty: "Medium",
    tags: ["Pointers"]
  },
  {
    question: "What is the purpose of std::move?",
    options: ["Move an object to another memory address unconditionally", "Enable an expression to be treated as an rvalue for move operations", "Copy all members", "Delete an object"],
    answer: 1,
    explanation: "std::move casts an expression to an rvalue reference category; the selected operation determines whether resources are moved.",
    difficulty: "Hard",
    tags: ["Move Semantics"]
  },
  {
    question: "What is the Rule of Five concerned with?",
    options: ["Five loop types", "Special member functions related to resource management", "Five inheritance levels", "Five template parameters"],
    answer: 1,
    explanation: "The Rule of Five concerns destructor, copy constructor, copy assignment, move constructor and move assignment.",
    difficulty: "Hard",
    tags: ["Resource Management"]
  },
  {
    question: "What can happen when a base class destructor is not virtual and a derived object is deleted through a base pointer?",
    options: ["Always safe cleanup", "Undefined behavior", "Automatic conversion to stack allocation", "Compile-time sorting"],
    answer: 1,
    explanation: "Deleting a derived object through a base pointer without an appropriate virtual destructor results in undefined behavior.",
    difficulty: "Hard",
    tags: ["Polymorphism", "Destructors"]
  },
  {
    question: "What is template specialization?",
    options: ["Providing a tailored implementation for particular template arguments", "Deleting all template arguments", "Making a class abstract", "Converting a template to a namespace"],
    answer: 0,
    explanation: "Specialization supplies a custom implementation for selected template arguments.",
    difficulty: "Hard",
    tags: ["Templates"]
  },
  {
    question: "What does std::weak_ptr help prevent?",
    options: ["All memory allocations", "Ownership cycles between shared_ptr objects", "Compile-time errors", "Vector reallocation"],
    answer: 1,
    explanation: "weak_ptr observes a shared object without contributing to its shared ownership count.",
    difficulty: "Hard",
    tags: ["Smart Pointers"]
  },
  {
    question: "What is the average time complexity of lookup in std::unordered_map?",
    options: ["O(1)", "O(log n)", "O(n log n)", "O(n squared)"],
    answer: 0,
    explanation: "unordered_map lookup is average constant time, though worst-case lookup can be linear.",
    difficulty: "Hard",
    tags: ["STL", "Complexity"]
  },
  {
    question: "What is the purpose of std::atomic?",
    options: ["Make operations on supported objects atomic", "Automatically create threads", "Sort shared containers", "Allocate objects on the stack"],
    answer: 0,
    explanation: "Atomic types provide atomic operations and synchronization facilities.",
    difficulty: "Hard",
    tags: ["Concurrency"]
  },
  {
    question: "What is the dangling pointer problem?",
    options: ["A pointer that refers to an object whose lifetime has ended", "A pointer to a valid array", "A constant pointer", "A pointer to a function"],
    answer: 0,
    explanation: "A dangling pointer refers to an object whose lifetime has ended or whose storage is no longer valid.",
    difficulty: "Hard",
    tags: ["Memory Safety"]
  }
],

"HTML": [
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0, explanation: "HTML stands for HyperText Markup Language.", difficulty: "Easy", tags: ["HTML Basics"] },
  { question: "Which element creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1, explanation: "The anchor element creates hyperlinks using href.", difficulty: "Easy", tags: ["Links"] },
  { question: "Which element displays an image?", options: ["<image>", "<img>", "<picture-src>", "<src>"], answer: 1, explanation: "The img element embeds an image.", difficulty: "Easy", tags: ["Images"] },
  { question: "Which attribute provides alternative text for an image?", options: ["title", "alt", "name", "description"], answer: 1, explanation: "The alt attribute provides text alternatives for images.", difficulty: "Easy", tags: ["Accessibility"] },
  { question: "Which element represents the largest heading by default?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2, explanation: "h1 represents the highest-level heading.", difficulty: "Easy", tags: ["Text"] },
  { question: "Which element creates an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1, explanation: "ul creates an unordered list.", difficulty: "Easy", tags: ["Lists"] },
  { question: "Which element creates a table row?", options: ["<td>", "<th>", "<tr>", "<table-row>"], answer: 2, explanation: "tr represents a table row.", difficulty: "Easy", tags: ["Tables"] },
  { question: "Which attribute uniquely identifies an HTML element?", options: ["class", "id", "style", "role"], answer: 1, explanation: "An id identifies an element uniquely within a document.", difficulty: "Easy", tags: ["Attributes"] },
  { question: "Which element creates a text input?", options: ["<input type='text'>", "<text>", "<textbox>", "<input-text>"], answer: 0, explanation: "An input element with type text creates a single-line text field.", difficulty: "Easy", tags: ["Forms"] },
  { question: "Which element defines document metadata?", options: ["<body>", "<meta>", "<footer>", "<section>"], answer: 1, explanation: "meta provides metadata about the document.", difficulty: "Easy", tags: ["Metadata"] },
  { question: "Which semantic element represents navigation links?", options: ["<nav>", "<links>", "<menuitem>", "<navigate>"], answer: 0, explanation: "The nav element represents a section containing navigation links.", difficulty: "Medium", tags: ["Semantic HTML"] },
  { question: "Which attribute connects a label to a form control?", options: ["name", "for", "target", "connect"], answer: 1, explanation: "The label for attribute matches the form control id.", difficulty: "Medium", tags: ["Forms", "Accessibility"] },
  { question: "What does the defer attribute do on a classic external script?", options: ["Runs before parsing", "Defers execution until parsing finishes", "Blocks the browser forever", "Removes the script"], answer: 1, explanation: "Deferred classic scripts execute after document parsing and before DOMContentLoaded.", difficulty: "Medium", tags: ["Scripts"] },
  { question: "Which element is used for scalable vector graphics?", options: ["<canvas>", "<svg>", "<vector>", "<graphic>"], answer: 1, explanation: "SVG provides vector-based graphics in HTML documents.", difficulty: "Medium", tags: ["Graphics"] },
  { question: "Which attribute enables native form validation for a required field?", options: ["mandatory", "required", "validate", "needed"], answer: 1, explanation: "The required attribute prevents submission when a supported required control is empty.", difficulty: "Medium", tags: ["Forms"] }
],

"CSS": [
  { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style System"], answer: 1, explanation: "CSS stands for Cascading Style Sheets.", difficulty: "Easy", tags: ["CSS Basics"] },
  { question: "Which property changes text color?", options: ["font-color", "text-color", "color", "foreground"], answer: 2, explanation: "The color property sets the foreground text color.", difficulty: "Easy", tags: ["Colors"] },
  { question: "Which selector targets an element by ID?", options: [".", "#", "*", "&"], answer: 1, explanation: "The # selector targets an element by its ID.", difficulty: "Easy", tags: ["Selectors"] },
  { question: "Which selector targets elements by class?", options: ["#", ".", "@", ":"], answer: 1, explanation: "A dot selector targets elements with a matching class.", difficulty: "Easy", tags: ["Selectors"] },
  { question: "Which property changes an element's background color?", options: ["color", "background-color", "fill-text", "bg"], answer: 1, explanation: "background-color sets an element's background color.", difficulty: "Easy", tags: ["Backgrounds"] },
  { question: "Which property controls text size?", options: ["font-size", "text-style", "size", "font-weight"], answer: 0, explanation: "font-size controls the size of text.", difficulty: "Easy", tags: ["Typography"] },
  { question: "Which property makes text bold?", options: ["font-style", "font-weight", "text-decoration", "font-family"], answer: 1, explanation: "font-weight controls the thickness of text.", difficulty: "Easy", tags: ["Typography"] },
  { question: "Which CSS property adds space inside an element's border?", options: ["margin", "padding", "gap", "outline"], answer: 1, explanation: "Padding is the space between content and border.", difficulty: "Easy", tags: ["Box Model"] },
  { question: "Which property adds space outside an element's border?", options: ["padding", "margin", "border-spacing", "inset"], answer: 1, explanation: "Margin creates space outside an element's border.", difficulty: "Easy", tags: ["Box Model"] },
  { question: "Which display value creates a flex container?", options: ["block", "inline", "flex", "grid-item"], answer: 2, explanation: "display:flex establishes a flex formatting context.", difficulty: "Easy", tags: ["Flexbox"] },
  { question: "Which property controls the main-axis distribution in flexbox?", options: ["align-items", "justify-content", "flex-wrap", "align-content"], answer: 1, explanation: "justify-content distributes flex items along the main axis.", difficulty: "Medium", tags: ["Flexbox"] },
  { question: "Which property defines grid columns?", options: ["grid-template-columns", "grid-column-gap", "grid-row", "column-layout"], answer: 0, explanation: "grid-template-columns defines the grid's column tracks.", difficulty: "Medium", tags: ["Grid"] },
  { question: "What does position: fixed do?", options: ["Positions relative to normal flow", "Positions relative to the viewport", "Always positions relative to parent", "Hides the element"], answer: 1, explanation: "Fixed positioning generally uses the viewport as its containing block.", difficulty: "Medium", tags: ["Positioning"] },
  { question: "What does z-index control?", options: ["Text size", "Stacking order", "Element width", "Animation duration"], answer: 1, explanation: "z-index influences stacking order in applicable stacking contexts.", difficulty: "Medium", tags: ["Positioning"] },
  { question: "Which at-rule supports responsive media queries?", options: ["@font-face", "@media", "@import-only", "@responsive"], answer: 1, explanation: "@media applies styles according to media features such as viewport width.", difficulty: "Medium", tags: ["Responsive Design"] }
],

"React.js": [
  { question: "What is React primarily used for?", options: ["Building user interfaces", "Managing databases", "Operating systems", "Network routing"], answer: 0, explanation: "React is a JavaScript library for building user interfaces.", difficulty: "Easy", tags: ["React Basics"] },
  { question: "What is a React component?", options: ["A reusable UI building block", "A database table", "A CSS property", "A browser extension"], answer: 0, explanation: "Components encapsulate reusable pieces of UI.", difficulty: "Easy", tags: ["Components"] },
  { question: "Which syntax is commonly used to describe React UI?", options: ["SQL", "JSX", "XML only", "Markdown"], answer: 1, explanation: "JSX is a syntax extension commonly used to describe React elements.", difficulty: "Easy", tags: ["JSX"] },
  { question: "Which hook manages local component state?", options: ["useEffect", "useState", "useMemo", "useRef"], answer: 1, explanation: "useState adds state to a function component.", difficulty: "Easy", tags: ["Hooks"] },
  { question: "Which prop is commonly used to identify list items?", options: ["id-only", "key", "indexKey", "ref"], answer: 1, explanation: "React uses keys to identify list items across renders.", difficulty: "Easy", tags: ["Lists"] },
  { question: "How are data commonly passed from a parent to a child component?", options: ["Props", "CSS", "SQL", "DOM mutation"], answer: 0, explanation: "Props pass data and callbacks from parent to child components.", difficulty: "Easy", tags: ["Props"] },
  { question: "What is a controlled input?", options: ["An input whose value is driven by React state", "An input without a value", "An input controlled only by CSS", "An input that cannot change"], answer: 0, explanation: "A controlled input receives its value from state and updates through event handlers.", difficulty: "Medium", tags: ["Forms"] },
  { question: "Which hook is used for synchronizing with external systems?", options: ["useState", "useEffect", "useContext", "useId"], answer: 1, explanation: "useEffect synchronizes a component with external systems.", difficulty: "Medium", tags: ["Hooks"] },
  { question: "What does useMemo cache?", options: ["A DOM node", "A computed value", "A network connection", "A CSS stylesheet"], answer: 1, explanation: "useMemo caches a calculation result between renders when dependencies remain unchanged.", difficulty: "Medium", tags: ["Performance"] },
  { question: "What does useRef return?", options: ["A state setter", "A mutable ref object", "A Promise", "A component"], answer: 1, explanation: "useRef returns an object whose current property persists between renders.", difficulty: "Medium", tags: ["Hooks"] },
  { question: "What is lifting state up?", options: ["Moving shared state to a common ancestor", "Moving CSS into HTML", "Deleting state", "Converting state to props permanently"], answer: 0, explanation: "Lifting state up places shared state in the closest common parent.", difficulty: "Medium", tags: ["State Management"] },
  { question: "Why should React state generally be treated as immutable?", options: ["To help React detect updates and preserve predictable rendering", "Because objects cannot be changed in JavaScript", "To disable components", "To prevent all rerenders"], answer: 0, explanation: "Creating updated state values supports predictable updates and change detection.", difficulty: "Medium", tags: ["State"] },
  { question: "What is the purpose of React Context?", options: ["Share values through a component subtree", "Replace JavaScript", "Create CSS classes", "Store files on disk"], answer: 0, explanation: "Context provides values to descendants without passing props through every intermediate component.", difficulty: "Medium", tags: ["Context"] },
  { question: "What does React.memo do?", options: ["Memoizes a component based on props", "Creates global state", "Fetches API data", "Adds a CSS animation"], answer: 0, explanation: "React.memo can skip rendering when props are unchanged according to its comparison.", difficulty: "Hard", tags: ["Performance"] },
  { question: "What is hydration in React applications?", options: ["Attaching React behavior to server-rendered HTML", "Deleting the DOM", "Compressing images", "Converting CSS to JSX"], answer: 0, explanation: "Hydration attaches client-side React behavior to HTML rendered on the server.", difficulty: "Hard", tags: ["Rendering"] }
],

"Node.js": [
  { question: "What is Node.js?", options: ["A JavaScript runtime", "A CSS framework", "A database", "An HTML editor"], answer: 0, explanation: "Node.js is a JavaScript runtime built on the V8 engine.", difficulty: "Easy", tags: ["Node Basics"] },
  { question: "Which engine executes JavaScript in Node.js?", options: ["SpiderMonkey", "V8", "Chakra", "Java VM"], answer: 1, explanation: "Node.js uses Google's V8 JavaScript engine.", difficulty: "Easy", tags: ["Runtime"] },
  { question: "Which object provides access to environment variables?", options: ["process.env", "window.env", "global.env", "node.config"], answer: 0, explanation: "process.env exposes environment variables to a Node.js process.", difficulty: "Easy", tags: ["Environment"] },
  { question: "Which module provides file-system operations?", options: ["http", "fs", "path", "events"], answer: 1, explanation: "The fs module provides file-system APIs.", difficulty: "Easy", tags: ["Modules"] },
  { question: "Which module helps work with file paths?", options: ["path", "url", "crypto", "stream"], answer: 0, explanation: "The path module provides utilities for file and directory paths.", difficulty: "Easy", tags: ["Modules"] },
  { question: "Which command initializes a Node project with default package metadata?", options: ["npm init -y", "node start", "npm build", "npx install"], answer: 0, explanation: "npm init -y creates a package.json with default values.", difficulty: "Easy", tags: ["NPM"] },
  { question: "What does package.json commonly contain?", options: ["Project metadata and dependency declarations", "Only images", "Operating system drivers", "Database rows"], answer: 0, explanation: "package.json describes project metadata, scripts and dependencies.", difficulty: "Easy", tags: ["NPM"] },
  { question: "Which module supports creating HTTP servers?", options: ["http", "fs", "assert", "buffer"], answer: 0, explanation: "The built-in http module provides HTTP server and client APIs.", difficulty: "Easy", tags: ["HTTP"] },
  { question: "What does npm install do?", options: ["Installs dependencies", "Deletes source code", "Starts a database", "Compiles HTML"], answer: 0, explanation: "npm install installs dependencies declared by a project or requested packages.", difficulty: "Easy", tags: ["NPM"] },
  { question: "What does module.exports do in CommonJS?", options: ["Exports values from a module", "Imports CSS", "Starts the event loop", "Creates a server"], answer: 0, explanation: "module.exports defines the value exposed by a CommonJS module.", difficulty: "Easy", tags: ["Modules"] },
  { question: "What is middleware in Express?", options: ["A function in the request-response processing chain", "A database engine", "A JavaScript compiler", "A file extension"], answer: 0, explanation: "Middleware functions can access request and response objects and call next or end the response.", difficulty: "Medium", tags: ["Express"] },
  { question: "Which Express method commonly handles GET requests?", options: ["app.get()", "app.fetch()", "app.read()", "app.request()"], answer: 0, explanation: "app.get registers a handler for HTTP GET requests.", difficulty: "Medium", tags: ["Express"] },
  { question: "What does the next function do in Express middleware?", options: ["Passes control to the next middleware or route handler", "Restarts Node", "Closes the server", "Creates a database"], answer: 0, explanation: "next passes control through the Express middleware chain.", difficulty: "Medium", tags: ["Express"] },
  { question: "What is the Node.js event loop responsible for?", options: ["Coordinating asynchronous callbacks", "Rendering CSS", "Compiling SQL", "Creating HTML tags"], answer: 0, explanation: "The event loop coordinates callbacks and non-blocking operations.", difficulty: "Medium", tags: ["Event Loop"] },
  { question: "Why should CPU-heavy synchronous work be avoided in request handlers?", options: ["It can block the event loop", "It increases CSS size", "It disables npm", "It changes HTML semantics"], answer: 0, explanation: "Long synchronous tasks prevent the event loop from handling other callbacks promptly.", difficulty: "Hard", tags: ["Performance"] }
],

"Data Structures & Algorithms": [
  { question: "Which data structure follows LIFO order?", options: ["Queue", "Stack", "Tree", "Graph"], answer: 1, explanation: "A stack removes the most recently inserted item first.", difficulty: "Easy", tags: ["Stack"] },
  { question: "Which data structure follows FIFO order?", options: ["Stack", "Queue", "Heap", "Tree"], answer: 1, explanation: "A queue removes items in the order they were inserted.", difficulty: "Easy", tags: ["Queue"] },
  { question: "What is the average time complexity of accessing an array element by index?", options: ["O(1)", "O(log n)", "O(n)", "O(n squared)"], answer: 0, explanation: "Array indexing is constant time.", difficulty: "Easy", tags: ["Arrays"] },
  { question: "Which structure consists of nodes connected by edges?", options: ["Array", "Graph", "Stack", "Hash table"], answer: 1, explanation: "A graph consists of vertices and edges.", difficulty: "Easy", tags: ["Graphs"] },
  { question: "Which traversal visits a tree root before its subtrees?", options: ["Inorder", "Postorder", "Preorder", "Level-order"], answer: 2, explanation: "Preorder visits root, then left subtree, then right subtree in a binary tree.", difficulty: "Easy", tags: ["Trees"] },
  { question: "Which search algorithm requires sorted data for its standard array implementation?", options: ["Linear search", "Binary search", "DFS", "BFS"], answer: 1, explanation: "Binary search relies on sorted order to discard half the search interval.", difficulty: "Easy", tags: ["Searching"] },
  { question: "Which structure is commonly used for BFS?", options: ["Stack", "Queue", "Heap", "Hash set only"], answer: 1, explanation: "Breadth-first search uses a queue to process vertices level by level.", difficulty: "Medium", tags: ["Graphs", "BFS"] },
  { question: "Which structure is commonly used for iterative DFS?", options: ["Queue", "Stack", "Sorted array", "Trie"], answer: 1, explanation: "Depth-first search can use a stack to explore deeper vertices first.", difficulty: "Medium", tags: ["Graphs", "DFS"] },
  { question: "What is the worst-case time complexity of linear search?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 2, explanation: "Linear search may inspect every element.", difficulty: "Medium", tags: ["Complexity"] },
  { question: "Which sorting algorithm has O(n log n) worst-case time and is stable in its standard form?", options: ["Selection sort", "Merge sort", "Quick sort", "Bubble sort"], answer: 1, explanation: "Merge sort has O(n log n) worst-case time and can preserve equal-element order.", difficulty: "Medium", tags: ["Sorting"] },
  { question: "What is a hash collision?", options: ["Two keys map to the same hash bucket", "An array becomes sorted", "A tree loses its root", "A queue becomes empty"], answer: 0, explanation: "A collision occurs when distinct keys map to the same bucket or hash value.", difficulty: "Medium", tags: ["Hashing"] },
  { question: "Which tree is height-balanced using AVL balance rules?", options: ["Binary search tree", "AVL tree", "Trie", "Heap"], answer: 1, explanation: "AVL trees maintain a balance factor of -1, 0 or 1 at each node.", difficulty: "Medium", tags: ["Trees"] },
  { question: "What is dynamic programming commonly used for?", options: ["Solving problems with overlapping subproblems and optimal substructure", "Only sorting strings", "Rendering graphics", "Compressing source files"], answer: 0, explanation: "Dynamic programming stores subproblem results to avoid repeated computation.", difficulty: "Hard", tags: ["Dynamic Programming"] },
  { question: "What is the time complexity of heap insertion in a binary heap?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explanation: "Insertion may move an element up the heap height, which is logarithmic.", difficulty: "Hard", tags: ["Heaps"] },
  { question: "Which algorithm finds shortest paths from one source with non-negative edge weights?", options: ["Dijkstra", "Kruskal", "Prim", "Topological sort"], answer: 0, explanation: "Dijkstra's algorithm finds single-source shortest paths when edge weights are non-negative.", difficulty: "Hard", tags: ["Graph Algorithms"] }
],

"Database Management Systems": [
  { question: "What does DBMS stand for?", options: ["Database Management System", "Data Backup Machine Service", "Digital Base Management Software", "Database Memory Structure"], answer: 0, explanation: "DBMS stands for Database Management System.", difficulty: "Easy", tags: ["DBMS Basics"] },
  { question: "Which language is commonly used to query relational databases?", options: ["HTML", "SQL", "CSS", "XML"], answer: 1, explanation: "SQL is the standard language for relational database operations.", difficulty: "Easy", tags: ["SQL"] },
  { question: "Which SQL command retrieves data?", options: ["GET", "SELECT", "FETCHROW", "OPEN"], answer: 1, explanation: "SELECT retrieves rows from database tables or views.", difficulty: "Easy", tags: ["SQL Queries"] },
  { question: "Which key uniquely identifies a row in a table?", options: ["Foreign key", "Primary key", "Composite index", "Alias"], answer: 1, explanation: "A primary key uniquely identifies each row in a table.", difficulty: "Easy", tags: ["Keys"] },
  { question: "Which SQL clause filters rows?", options: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"], answer: 1, explanation: "WHERE filters rows according to a condition.", difficulty: "Easy", tags: ["SQL"] },
  { question: "Which SQL command inserts a new row?", options: ["ADD", "INSERT", "UPDATE", "CREATE"], answer: 1, explanation: "INSERT adds rows to a table.", difficulty: "Easy", tags: ["SQL"] },
  { question: "Which SQL command modifies existing rows?", options: ["ALTER", "UPDATE", "INSERT", "SELECT"], answer: 1, explanation: "UPDATE changes values in existing rows.", difficulty: "Easy", tags: ["SQL"] },
  { question: "Which clause sorts query results?", options: ["SORT", "ORDER BY", "GROUP BY", "HAVING"], answer: 1, explanation: "ORDER BY sorts the result set.", difficulty: "Easy", tags: ["SQL"] },
  { question: "What does NULL represent in SQL?", options: ["Zero", "An unknown or missing value", "An empty string always", "False"], answer: 1, explanation: "NULL represents missing or unknown information.", difficulty: "Easy", tags: ["NULL"] },
  { question: "Which SQL function counts rows?", options: ["SUM()", "COUNT()", "TOTALROWS()", "NUMBER()"], answer: 1, explanation: "COUNT returns the number of rows or non-NULL expression values, depending on its argument.", difficulty: "Easy", tags: ["Aggregate Functions"] },
  { question: "What is normalization?", options: ["Organizing data to reduce redundancy and anomalies", "Encrypting every column", "Sorting all tables", "Deleting indexes"], answer: 0, explanation: "Normalization structures relational data to reduce redundancy and update anomalies.", difficulty: "Medium", tags: ["Normalization"] },
  { question: "What does a foreign key do?", options: ["Encrypts a row", "References a key in another or the same table", "Sorts query results", "Creates a database user"], answer: 1, explanation: "A foreign key enforces a relationship by referencing a candidate key, commonly a primary key.", difficulty: "Medium", tags: ["Relationships"] },
  { question: "Which join returns matching rows from both tables?", options: ["INNER JOIN", "CROSS JOIN", "FULL JOIN", "SELF JOIN only"], answer: 0, explanation: "INNER JOIN returns rows satisfying the join condition.", difficulty: "Medium", tags: ["Joins"] },
  { question: "What does ACID describe?", options: ["Database transaction properties", "SQL data types", "Index algorithms", "Network protocols"], answer: 0, explanation: "ACID stands for Atomicity, Consistency, Isolation and Durability.", difficulty: "Medium", tags: ["Transactions"] },
  { question: "What is an index primarily used for?", options: ["Speeding up data retrieval", "Replacing primary keys", "Deleting duplicate rows automatically", "Encrypting backups"], answer: 0, explanation: "Indexes can improve lookup performance at the cost of storage and write overhead.", difficulty: "Hard", tags: ["Indexing"] }
],

"Operating Systems": [
  { question: "What is an operating system?", options: ["System software managing hardware and resources", "A text editor", "A database query", "A programming language"], answer: 0, explanation: "An operating system manages hardware resources and provides services to programs.", difficulty: "Easy", tags: ["OS Basics"] },
  { question: "What is a process?", options: ["A program in execution", "A source file only", "A CPU register", "A network cable"], answer: 0, explanation: "A process is an instance of a program being executed.", difficulty: "Easy", tags: ["Processes"] },
  { question: "What is a thread?", options: ["A unit of execution within a process", "A disk partition", "A compiler", "A file extension"], answer: 0, explanation: "A thread is an execution path within a process.", difficulty: "Easy", tags: ["Threads"] },
  { question: "Which component schedules processes for CPU execution?", options: ["CPU scheduler", "Text editor", "File explorer", "Assembler"], answer: 0, explanation: "The CPU scheduler selects processes or threads for execution.", difficulty: "Easy", tags: ["Scheduling"] },
  { question: "What is RAM?", options: ["Volatile main memory", "Permanent optical storage", "A network protocol", "A processor instruction"], answer: 0, explanation: "RAM is volatile memory used for active data and programs.", difficulty: "Easy", tags: ["Memory"] },
  { question: "What is virtual memory?", options: ["A memory-management abstraction using address translation and backing storage", "A physical CPU core", "A type of keyboard", "A programming syntax"], answer: 0, explanation: "Virtual memory provides processes with virtual address spaces mapped to physical memory and possibly secondary storage.", difficulty: "Medium", tags: ["Virtual Memory"] },
  { question: "What is deadlock?", options: ["Processes waiting indefinitely for resources held by one another", "A fast CPU operation", "A file format", "A completed process"], answer: 0, explanation: "Deadlock is a state where a set of processes cannot proceed because each waits for resources held by others.", difficulty: "Medium", tags: ["Deadlocks"] },
  { question: "Which is one necessary condition for deadlock?", options: ["Circular wait", "Unlimited resources", "No mutual exclusion", "No waiting"], answer: 0, explanation: "Circular wait is one of the four Coffman conditions for deadlock.", difficulty: "Medium", tags: ["Deadlocks"] },
  { question: "What is a context switch?", options: ["Saving and restoring execution state between tasks", "Changing a file extension", "Formatting a disk", "Compiling a program"], answer: 0, explanation: "A context switch changes the CPU from one task to another by preserving execution state.", difficulty: "Medium", tags: ["Scheduling"] },
  { question: "Which scheduling algorithm uses a fixed time quantum?", options: ["Round Robin", "FCFS", "Shortest Job First", "Non-preemptive priority only"], answer: 0, explanation: "Round Robin allocates each ready process a time slice.", difficulty: "Medium", tags: ["Scheduling"] },
  { question: "What is a semaphore?", options: ["A synchronization primitive", "A file system", "A CPU architecture", "A compiler"], answer: 0, explanation: "A semaphore coordinates access to shared resources using counters and operations.", difficulty: "Medium", tags: ["Synchronization"] },
  { question: "What is a page fault?", options: ["An access requiring a page not currently mapped as present in memory", "A syntax error", "A failed network packet", "A disk format"], answer: 0, explanation: "A page fault occurs when memory access requires OS handling because the page is not currently available as mapped.", difficulty: "Medium", tags: ["Paging"] },
  { question: "What is thrashing?", options: ["Excessive paging that leaves little time for useful execution", "A fast scheduling algorithm", "A file compression method", "A type of CPU cache"], answer: 0, explanation: "Thrashing occurs when the system spends excessive time moving pages rather than executing processes.", difficulty: "Hard", tags: ["Memory Management"] },
  { question: "What is the purpose of a TLB?", options: ["Cache recent virtual-to-physical address translations", "Store files permanently", "Schedule disk requests", "Compile system calls"], answer: 0, explanation: "A translation lookaside buffer caches address translations to speed up memory access.", difficulty: "Hard", tags: ["Memory Management"] },
  { question: "What is a race condition?", options: ["Outcome depends on timing of concurrent operations", "A CPU speed test", "A process that has terminated", "A disk scheduling policy"], answer: 0, explanation: "A race condition occurs when concurrent operations access shared state and results depend on timing.", difficulty: "Hard", tags: ["Concurrency"] }
],

"Computer Networks": [
  { question: "What does LAN stand for?", options: ["Local Area Network", "Large Access Node", "Linked Application Network", "Long Area Number"], answer: 0, explanation: "LAN stands for Local Area Network.", difficulty: "Easy", tags: ["Networking Basics"] },
  { question: "Which protocol is used to transfer web pages securely?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], answer: 1, explanation: "HTTPS is HTTP protected by TLS.", difficulty: "Easy", tags: ["Protocols"] },
  { question: "What does IP stand for?", options: ["Internet Protocol", "Internal Process", "Integrated Program", "Input Port"], answer: 0, explanation: "IP stands for Internet Protocol.", difficulty: "Easy", tags: ["IP"] },
  { question: "Which device forwards packets between networks?", options: ["Switch", "Router", "Hub", "Repeater only"], answer: 1, explanation: "Routers forward packets between networks using network-layer information.", difficulty: "Easy", tags: ["Devices"] },
  { question: "Which protocol translates domain names to IP addresses?", options: ["DNS", "DHCP", "FTP", "ARP"], answer: 0, explanation: "DNS resolves domain names into resource records such as IP addresses.", difficulty: "Easy", tags: ["DNS"] },
  { question: "Which protocol automatically assigns IP configuration to clients?", options: ["DNS", "DHCP", "SMTP", "SSH"], answer: 1, explanation: "DHCP dynamically supplies network configuration to clients.", difficulty: "Easy", tags: ["DHCP"] },
  { question: "Which transport protocol provides reliable ordered byte streams?", options: ["UDP", "TCP", "IP", "ICMP"], answer: 1, explanation: "TCP provides reliable, ordered byte-stream transport.", difficulty: "Easy", tags: ["TCP"] },
  { question: "Which protocol is connectionless at the transport layer?", options: ["TCP", "UDP", "TLS", "SSH"], answer: 1, explanation: "UDP sends datagrams without establishing a transport connection.", difficulty: "Easy", tags: ["UDP"] },
  { question: "Which device commonly forwards Ethernet frames using MAC addresses?", options: ["Router", "Switch", "Modem only", "Firewall only"], answer: 1, explanation: "An Ethernet switch learns and forwards frames using MAC addresses.", difficulty: "Medium", tags: ["Switching"] },
  { question: "How many layers are in the OSI reference model?", options: ["4", "5", "7", "8"], answer: 2, explanation: "The OSI model has seven layers.", difficulty: "Medium", tags: ["OSI Model"] },
  { question: "Which layer of the OSI model is responsible for routing?", options: ["Physical", "Data Link", "Network", "Presentation"], answer: 2, explanation: "The network layer handles logical addressing and routing.", difficulty: "Medium", tags: ["OSI Model"] },
  { question: "What is the purpose of ARP in IPv4 networks?", options: ["Resolve an IPv4 address to a link-layer address on a local network", "Encrypt HTTP", "Assign domain names", "Transfer email"], answer: 0, explanation: "ARP discovers the link-layer address associated with an IPv4 address on a local network.", difficulty: "Medium", tags: ["ARP"] },
  { question: "What is a subnet mask used for?", options: ["Distinguishing network and host portions of an IPv4 address", "Encrypting packets", "Assigning port numbers", "Resolving DNS"], answer: 0, explanation: "A subnet mask identifies which IPv4 address bits represent the network prefix.", difficulty: "Medium", tags: ["Subnetting"] },
  { question: "What is the purpose of the TCP three-way handshake?", options: ["Establish a TCP connection", "Close a DNS zone", "Encrypt a disk", "Assign a MAC address"], answer: 0, explanation: "SYN, SYN-ACK and ACK establish synchronized TCP connection state.", difficulty: "Hard", tags: ["TCP"] },
  { question: "Which IPv4 address is the loopback address?", options: ["8.8.8.8", "127.0.0.1", "192.168.1.1", "255.255.255.255"], answer: 1, explanation: "127.0.0.1 is a commonly used IPv4 loopback address.", difficulty: "Hard", tags: ["IP Addressing"] }
],

"Software Engineering": [
  { question: "What is software engineering?", options: ["A systematic approach to developing and maintaining software", "Only writing code", "Only testing hardware", "A database language"], answer: 0, explanation: "Software engineering applies systematic engineering principles to software.", difficulty: "Easy", tags: ["Basics"] },
  { question: "What does SDLC stand for?", options: ["Software Development Life Cycle", "System Data Link Control", "Software Design Language Code", "Secure Digital Logic Circuit"], answer: 0, explanation: "SDLC describes stages in software development.", difficulty: "Easy", tags: ["SDLC"] },
  { question: "Which phase gathers user and system needs?", options: ["Requirements analysis", "Deployment", "Maintenance", "Coding only"], answer: 0, explanation: "Requirements analysis identifies and documents stakeholder needs.", difficulty: "Easy", tags: ["Requirements"] },
  { question: "What is a software bug?", options: ["A defect causing incorrect or unexpected behavior", "A feature request", "A compiler brand", "A database table"], answer: 0, explanation: "A bug is a defect in software behavior or implementation.", difficulty: "Easy", tags: ["Testing"] },
  { question: "What is unit testing?", options: ["Testing individual units of code", "Testing a whole organization", "Testing only network cables", "Testing user accounts"], answer: 0, explanation: "Unit tests check small isolated units such as functions or methods.", difficulty: "Easy", tags: ["Testing"] },
  { question: "What is version control used for?", options: ["Tracking changes to files and coordinating work", "Increasing CPU speed", "Compressing databases", "Replacing testing"], answer: 0, explanation: "Version control tracks changes and supports collaboration.", difficulty: "Easy", tags: ["Git"] },
  { question: "What is an Agile approach?", options: ["Iterative and adaptive development", "A single fixed release with no feedback", "A database engine", "A programming language"], answer: 0, explanation: "Agile emphasizes iterative delivery, collaboration and adapting to change.", difficulty: "Medium", tags: ["Agile"] },
  { question: "What is a sprint in Scrum?", options: ["A fixed-length development iteration", "A code editor", "A production database", "A deployment server"], answer: 0, explanation: "A sprint is a time-boxed iteration in Scrum.", difficulty: "Medium", tags: ["Scrum"] },
  { question: "What is continuous integration?", options: ["Frequently integrating code changes with automated checks", "Manually copying files monthly", "Avoiding tests", "Writing only documentation"], answer: 0, explanation: "CI integrates changes regularly and runs automated builds and tests.", difficulty: "Medium", tags: ["CI/CD"] },
  { question: "What is regression testing?", options: ["Checking that changes have not broken existing behavior", "Testing only new hardware", "Removing old code", "Measuring network speed"], answer: 0, explanation: "Regression tests detect unintended effects of software changes.", difficulty: "Medium", tags: ["Testing"] },
  { question: "What is an API?", options: ["An interface through which software components communicate", "A graphics card", "A type of operating system", "A file compression format"], answer: 0, explanation: "An API defines how software components interact.", difficulty: "Medium", tags: ["Architecture"] },
  { question: "What is refactoring?", options: ["Improving internal code structure without changing observable behavior", "Adding unrelated features", "Deleting all tests", "Changing the programming language"], answer: 0, explanation: "Refactoring improves code design while preserving behavior.", difficulty: "Medium", tags: ["Code Quality"] },
  { question: "What is technical debt?", options: ["Future cost caused by expedient design or implementation choices", "A financial loan for computers", "A software license", "A testing framework"], answer: 0, explanation: "Technical debt represents future work arising from shortcuts or suboptimal decisions.", difficulty: "Hard", tags: ["Maintainability"] },
  { question: "What does cohesion measure in software design?", options: ["How closely related responsibilities within a module are", "Network speed", "Number of users", "Database size"], answer: 0, explanation: "High cohesion means a module's responsibilities are strongly related.", difficulty: "Hard", tags: ["Design Principles"] },
  { question: "What does coupling measure?", options: ["Dependency between modules", "The number of comments", "CPU clock speed", "Screen resolution"], answer: 0, explanation: "Coupling measures how strongly one module depends on others.", difficulty: "Hard", tags: ["Design Principles"] }
],

"Data Analytics": [
  { question: "What is data analytics?", options: ["Examining data to discover insights", "Writing only HTML", "Installing an operating system", "Designing hardware"], answer: 0, explanation: "Data analytics examines data to answer questions and support decisions.", difficulty: "Easy", tags: ["Analytics Basics"] },
  { question: "Which tool is widely used for tabular data analysis in Python?", options: ["Pandas", "Pygame", "Turtle", "Flask"], answer: 0, explanation: "Pandas provides DataFrame and Series structures for data analysis.", difficulty: "Easy", tags: ["Python", "Pandas"] },
  { question: "What is a DataFrame?", options: ["A two-dimensional labeled data structure", "A network protocol", "A CSS layout", "A database server"], answer: 0, explanation: "A Pandas DataFrame organizes data into labeled rows and columns.", difficulty: "Easy", tags: ["Pandas"] },
  { question: "What does mean calculate?", options: ["Arithmetic average", "Middle value", "Most frequent value", "Maximum value"], answer: 0, explanation: "The arithmetic mean is the sum divided by the number of observations.", difficulty: "Easy", tags: ["Statistics"] },
  { question: "What is the median?", options: ["Middle value in ordered data", "Largest value", "Smallest value", "Sum of values"], answer: 0, explanation: "The median is the central ordered value or average of two central values.", difficulty: "Easy", tags: ["Statistics"] },
  { question: "Which chart is useful for showing a distribution?", options: ["Histogram", "Pie chart only", "Network diagram", "Gantt chart"], answer: 0, explanation: "A histogram groups numeric values into bins to show their distribution.", difficulty: "Easy", tags: ["Visualization"] },
  { question: "What is data cleaning?", options: ["Detecting and correcting data quality problems", "Deleting every row", "Encrypting a dataset", "Changing all values to text"], answer: 0, explanation: "Data cleaning handles missing, incorrect, duplicated or inconsistent values.", difficulty: "Easy", tags: ["Data Preparation"] },
  { question: "What does correlation measure?", options: ["Association between variables", "Proof of causation", "File size", "Database speed"], answer: 0, explanation: "Correlation measures the strength and direction of association, not necessarily causation.", difficulty: "Medium", tags: ["Statistics"] },
  { question: "What is an outlier?", options: ["An observation unusually distant from others", "The average", "A column name", "A chart title"], answer: 0, explanation: "An outlier is an observation that differs substantially from the rest of a dataset.", difficulty: "Medium", tags: ["Statistics"] },
  { question: "What is exploratory data analysis?", options: ["Summarizing and visualizing data to understand its characteristics", "Deploying a server", "Writing application code only", "Encrypting data"], answer: 0, explanation: "EDA uses summaries and visualizations to inspect patterns and anomalies.", difficulty: "Medium", tags: ["EDA"] },
  { question: "Which SQL clause groups rows for aggregation?", options: ["GROUP BY", "ORDER BY", "LIMIT", "DISTINCT"], answer: 0, explanation: "GROUP BY groups rows with common values for aggregate calculations.", difficulty: "Medium", tags: ["SQL"] },
  { question: "What is a KPI?", options: ["Key Performance Indicator", "Known Programming Interface", "Kernel Process Index", "Key Python Instruction"], answer: 0, explanation: "A KPI is a measurable indicator used to track performance against an objective.", difficulty: "Medium", tags: ["Business Analytics"] },
  { question: "What is data leakage in predictive analysis?", options: ["Using information unavailable at prediction time", "Losing a CSV file", "Deleting duplicate rows", "Compressing data"], answer: 0, explanation: "Leakage lets information from outside the valid training information influence model building.", difficulty: "Hard", tags: ["Model Evaluation"] },
  { question: "Why is a validation dataset used?", options: ["To tune models and compare alternatives", "To replace all training data", "To store passwords", "To format charts"], answer: 0, explanation: "Validation data supports model selection and hyperparameter tuning.", difficulty: "Hard", tags: ["Machine Learning"] },
  { question: "What does a confidence interval express?", options: ["Uncertainty around an estimated parameter using a specified procedure", "A guaranteed range for every individual observation", "The number of rows", "A correlation value"], answer: 0, explanation: "A confidence interval is produced by a procedure with a stated long-run coverage level.", difficulty: "Hard", tags: ["Statistics"] }
],

"Machine Learning": [
  { question: "What is machine learning?", options: ["A field where systems learn patterns from data", "A markup language", "A database", "A computer cable"], answer: 0, explanation: "Machine learning develops algorithms that learn patterns from data.", difficulty: "Easy", tags: ["ML Basics"] },
  { question: "Which learning type uses labeled examples?", options: ["Unsupervised", "Supervised", "Reinforcement only", "Random learning"], answer: 1, explanation: "Supervised learning uses labeled input-output examples.", difficulty: "Easy", tags: ["Supervised Learning"] },
  { question: "Which task predicts a continuous numeric value?", options: ["Classification", "Regression", "Clustering", "Tokenization"], answer: 1, explanation: "Regression predicts numeric quantities.", difficulty: "Easy", tags: ["Regression"] },
  { question: "Which task predicts a category?", options: ["Classification", "Regression", "Normalization", "Sampling"], answer: 0, explanation: "Classification predicts discrete classes or labels.", difficulty: "Easy", tags: ["Classification"] },
  { question: "What is overfitting?", options: ["A model fitting training data too closely and generalizing poorly", "A model with no parameters", "A missing dataset", "A faster training algorithm"], answer: 0, explanation: "Overfitting occurs when a model learns training-specific patterns including noise.", difficulty: "Easy", tags: ["Overfitting"] },
  { question: "What is a training dataset used for?", options: ["Fitting model parameters", "Only final reporting", "Storing application passwords", "Rendering images"], answer: 0, explanation: "Training data is used to fit the model.", difficulty: "Easy", tags: ["Training"] },
  { question: "What is a test dataset used for?", options: ["Estimating performance on unseen data", "Training every model parameter", "Choosing file names", "Cleaning source code"], answer: 0, explanation: "A held-out test set provides a final evaluation of generalization.", difficulty: "Easy", tags: ["Evaluation"] },
  { question: "Which algorithm is commonly used for classification and regression?", options: ["Decision tree", "Bubble sort", "Binary search", "Dijkstra"], answer: 0, explanation: "Decision trees can be used for both classification and regression.", difficulty: "Medium", tags: ["Algorithms"] },
  { question: "What does K in K-nearest neighbors represent?", options: ["Number of neighbors considered", "Number of classes always", "Number of features", "Number of training epochs"], answer: 0, explanation: "K is the number of nearby training samples used to make a prediction.", difficulty: "Medium", tags: ["KNN"] },
  { question: "What is feature scaling?", options: ["Transforming features to comparable numeric scales", "Deleting features", "Increasing dataset size", "Converting labels to images"], answer: 0, explanation: "Scaling transforms feature ranges or distributions, often benefiting distance-based and gradient-based models.", difficulty: "Medium", tags: ["Preprocessing"] },
  { question: "What does a confusion matrix summarize?", options: ["Counts of predicted versus actual classes", "Model source code", "Feature correlations only", "Training file sizes"], answer: 0, explanation: "A confusion matrix shows classification outcomes by actual and predicted class.", difficulty: "Medium", tags: ["Evaluation"] },
  { question: "What is cross-validation used for?", options: ["Assessing model performance across data splits", "Compressing model files", "Converting images", "Removing all outliers"], answer: 0, explanation: "Cross-validation evaluates model performance across multiple train-validation partitions.", difficulty: "Medium", tags: ["Evaluation"] },
  { question: "What is regularization?", options: ["Adding a penalty to discourage overly complex models", "Increasing every parameter without limit", "Deleting labels", "Sorting training examples"], answer: 0, explanation: "Regularization penalizes complexity to help reduce overfitting.", difficulty: "Hard", tags: ["Regularization"] },
  { question: "What does gradient descent optimize?", options: ["A loss function by iteratively updating parameters", "The number of CSV columns", "File permissions", "Network routing"], answer: 0, explanation: "Gradient descent updates parameters in the direction that reduces the objective locally.", difficulty: "Hard", tags: ["Optimization"] },
  { question: "What is data leakage?", options: ["Training uses information that would not be available at prediction time", "A model has too few features", "A dataset is stored in CSV", "A chart has missing labels"], answer: 0, explanation: "Leakage produces overly optimistic evaluation by exposing unavailable information to training.", difficulty: "Hard", tags: ["Evaluation"] }
],

"Artificial Intelligence": [
  { question: "What does AI stand for?", options: ["Artificial Intelligence", "Automated Internet", "Advanced Integration", "Applied Interface"], answer: 0, explanation: "AI stands for Artificial Intelligence.", difficulty: "Easy", tags: ["AI Basics"] },
  { question: "What is an intelligent agent?", options: ["An entity that perceives its environment and takes actions", "A database table", "A CSS selector", "A file format"], answer: 0, explanation: "An agent perceives its environment through sensors and acts through effectors.", difficulty: "Easy", tags: ["Agents"] },
  { question: "Which field focuses on enabling computers to process human language?", options: ["NLP", "Networking", "Operating systems", "Graphics"], answer: 0, explanation: "Natural Language Processing focuses on language understanding and generation.", difficulty: "Easy", tags: ["NLP"] },
  { question: "What is a search algorithm in AI used for?", options: ["Exploring possible states to find a solution", "Compressing images", "Formatting documents", "Creating passwords"], answer: 0, explanation: "Search algorithms explore state spaces to find paths or solutions.", difficulty: "Easy", tags: ["Search"] },
  { question: "What is a heuristic?", options: ["A rule of thumb that guides search", "A database backup", "A programming language", "A network port"], answer: 0, explanation: "A heuristic estimates which states are promising during search.", difficulty: "Easy", tags: ["Heuristics"] },
  { question: "Which algorithm is a classic uninformed search method?", options: ["Breadth-first search", "A* only", "Gradient descent", "K-means"], answer: 0, explanation: "Breadth-first search explores states by increasing depth without a heuristic.", difficulty: "Easy", tags: ["Search"] },
  { question: "What is knowledge representation?", options: ["Structuring information so an AI system can reason with it", "Saving images only", "Formatting source code", "Assigning IP addresses"], answer: 0, explanation: "Knowledge representation encodes facts and relationships for computational reasoning.", difficulty: "Medium", tags: ["Knowledge Representation"] },
  { question: "What does A* search use to rank a node?", options: ["Path cost plus heuristic estimate", "Only alphabetical order", "Only node depth", "Random selection"], answer: 0, explanation: "A* uses f(n)=g(n)+h(n), combining path cost and estimated remaining cost.", difficulty: "Medium", tags: ["A Star"] },
  { question: "What is an expert system?", options: ["A system that applies encoded domain knowledge and rules", "A computer monitor", "A database index", "A network switch"], answer: 0, explanation: "Expert systems use a knowledge base and inference mechanisms to solve domain problems.", difficulty: "Medium", tags: ["Expert Systems"] },
  { question: "What is the purpose of an inference engine?", options: ["Apply rules to known facts to derive conclusions", "Render a webpage", "Compress audio", "Schedule CPU tasks"], answer: 0, explanation: "An inference engine applies logical rules to facts in a knowledge base.", difficulty: "Medium", tags: ["Reasoning"] },
  { question: "What is reinforcement learning?", options: ["Learning through interaction and reward signals", "Learning only from labeled images", "A sorting technique", "A database normalization form"], answer: 0, explanation: "An agent learns a policy by interacting with an environment and receiving rewards.", difficulty: "Medium", tags: ["Reinforcement Learning"] },
  { question: "What is a large language model?", options: ["A model trained on large text datasets to process and generate language", "A database server", "A graphics driver", "A network protocol"], answer: 0, explanation: "LLMs learn statistical language patterns from large-scale training data.", difficulty: "Medium", tags: ["LLMs"] },
  { question: "What is hallucination in generative AI?", options: ["A plausible-sounding but unsupported or incorrect output", "A verified citation", "A model update", "A network timeout"], answer: 0, explanation: "A hallucination is generated content that is not grounded in reliable evidence.", difficulty: "Hard", tags: ["Generative AI"] },
  { question: "What does retrieval-augmented generation combine?", options: ["Retrieval of relevant information with language generation", "Only image compression", "Sorting and searching arrays", "CPU scheduling and paging"], answer: 0, explanation: "RAG retrieves external context and supplies it to a generator to ground responses.", difficulty: "Hard", tags: ["RAG"] },
  { question: "What is the purpose of an embedding in AI systems?", options: ["Represent data as numeric vectors capturing useful relationships", "Encrypt an entire database", "Compile source code", "Create a network cable"], answer: 0, explanation: "Embeddings represent items as vectors so similarity and semantic relationships can be computed.", difficulty: "Hard", tags: ["Embeddings"] }
],

"Cybersecurity": [
  { question: "What is cybersecurity?", options: ["Protecting systems, networks and data from digital threats", "Designing logos", "Writing spreadsheets", "Creating web animations"], answer: 0, explanation: "Cybersecurity protects digital systems and information from attacks and unauthorized access.", difficulty: "Easy", tags: ["Security Basics"] },
  { question: "What does CIA stand for in information security?", options: ["Confidentiality, Integrity, Availability", "Control, Internet, Access", "Computer, Information, Authentication", "Cyber, Intelligence, Administration"], answer: 0, explanation: "The CIA triad represents confidentiality, integrity and availability.", difficulty: "Easy", tags: ["CIA Triad"] },
  { question: "What is phishing?", options: ["Deceptive messages designed to steal information", "A database backup", "A software update", "A network cable"], answer: 0, explanation: "Phishing tricks people into revealing sensitive information or taking unsafe actions.", difficulty: "Easy", tags: ["Threats"] },
  { question: "What is malware?", options: ["Malicious software", "A secure password", "A backup file", "A firewall rule"], answer: 0, explanation: "Malware is software designed to harm, disrupt or gain unauthorized access.", difficulty: "Easy", tags: ["Threats"] },
  { question: "What is authentication?", options: ["Verifying an identity", "Assigning permissions only", "Encrypting a hard disk", "Deleting user accounts"], answer: 0, explanation: "Authentication verifies who a user or system claims to be.", difficulty: "Easy", tags: ["Authentication"] },
  { question: "What is authorization?", options: ["Determining what an authenticated identity may access", "Verifying a username only", "Changing a password", "Scanning a network"], answer: 0, explanation: "Authorization determines allowed actions and resources.", difficulty: "Easy", tags: ["Authorization"] },
  { question: "What is multi-factor authentication?", options: ["Using two or more distinct authentication factors", "Using the same password twice", "Sharing one account", "Disabling login checks"], answer: 0, explanation: "MFA combines independent factors such as knowledge, possession or inherence.", difficulty: "Easy", tags: ["MFA"] },
  { question: "What is encryption?", options: ["Transforming data into a form intended to be unreadable without the appropriate key", "Deleting data", "Compressing a folder only", "Sorting a database"], answer: 0, explanation: "Encryption protects confidentiality by transforming plaintext into ciphertext using cryptographic keys.", difficulty: "Medium", tags: ["Cryptography"] },
  { question: "What is a hash function used for in security?", options: ["Mapping input data to a fixed-length digest", "Reversibly encrypting files", "Assigning IP addresses", "Creating user interfaces"], answer: 0, explanation: "Cryptographic hash functions produce fixed-length digests and are used in integrity checks and password storage schemes.", difficulty: "Medium", tags: ["Hashing"] },
  { question: "What does HTTPS protect?", options: ["HTTP communication using TLS", "A computer from every virus", "Only DNS records", "A local keyboard"], answer: 0, explanation: "HTTPS protects HTTP traffic with TLS encryption and authentication.", difficulty: "Medium", tags: ["Network Security"] },
  { question: "What is a firewall?", options: ["A system that filters network traffic according to rules", "A password manager", "A file compressor", "A database index"], answer: 0, explanation: "Firewalls enforce traffic policies between network zones or hosts.", difficulty: "Medium", tags: ["Network Security"] },
  { question: "What is SQL injection?", options: ["Inserting untrusted input into SQL in a way that changes query structure", "Encrypting database rows", "Creating a database backup", "Sorting SQL results"], answer: 0, explanation: "SQL injection occurs when unsafe query construction lets input alter SQL commands.", difficulty: "Medium", tags: ["Web Security"] },
  { question: "What is the principle of least privilege?", options: ["Granting only the permissions needed for a task", "Giving every user administrator access", "Sharing passwords", "Disabling audit logs"], answer: 0, explanation: "Least privilege minimizes permissions to reduce potential damage.", difficulty: "Hard", tags: ["Access Control"] },
  { question: "What is a zero-day vulnerability?", options: ["A vulnerability unknown to or not yet patched by the responsible vendor", "A vulnerability fixed years ago", "A harmless code style issue", "A scheduled backup"], answer: 0, explanation: "A zero-day vulnerability is one for which defenders have had little or no time to develop and deploy a fix.", difficulty: "Hard", tags: ["Vulnerabilities"] },
  { question: "What is defense in depth?", options: ["Using multiple complementary security layers", "Using one password for all systems", "Disabling monitoring", "Relying on a single firewall"], answer: 0, explanation: "Defense in depth layers controls so one failure does not expose the entire system.", difficulty: "Hard", tags: ["Security Architecture"] }
],

"UI/UX Design": [
  { question: "What does UI stand for?", options: ["User Interface", "Universal Internet", "User Integration", "Unified Information"], answer: 0, explanation: "UI stands for User Interface.", difficulty: "Easy", tags: ["UI Basics"] },
  { question: "What does UX stand for?", options: ["User Experience", "Universal Extension", "User Execution", "Unified Exchange"], answer: 0, explanation: "UX stands for User Experience.", difficulty: "Easy", tags: ["UX Basics"] },
  { question: "What is a wireframe?", options: ["A low-detail layout showing structure", "A final production database", "A programming language", "A server log"], answer: 0, explanation: "Wireframes represent page structure and content hierarchy.", difficulty: "Easy", tags: ["Wireframing"] },
  { question: "What is a prototype?", options: ["An interactive representation used to explore a design", "A final database schema", "A network device", "A programming compiler"], answer: 0, explanation: "Prototypes simulate interactions and help test design ideas.", difficulty: "Easy", tags: ["Prototyping"] },
  { question: "What is usability?", options: ["How effectively and efficiently users can achieve goals", "The number of colors used", "The file size of an image", "The speed of a CPU"], answer: 0, explanation: "Usability concerns effectiveness, efficiency and satisfaction in use.", difficulty: "Easy", tags: ["Usability"] },
  { question: "What is visual hierarchy?", options: ["Arranging elements to communicate relative importance", "Sorting files alphabetically", "Creating database relationships", "Writing HTML only"], answer: 0, explanation: "Visual hierarchy guides attention through size, contrast, spacing and placement.", difficulty: "Easy", tags: ["Visual Design"] },
  { question: "What is a design system?", options: ["Reusable design standards and components", "A computer operating system", "A data warehouse", "A network protocol"], answer: 0, explanation: "A design system provides shared tokens, patterns and components for consistent experiences.", difficulty: "Medium", tags: ["Design Systems"] },
  { question: "What is user research?", options: ["Studying user needs, behaviors and context", "Guessing what users want", "Testing only server speed", "Writing CSS variables"], answer: 0, explanation: "User research gathers evidence about people and their interaction with products.", difficulty: "Medium", tags: ["Research"] },
  { question: "What is an empathy map used for?", options: ["Organizing what users say, think, do and feel", "Measuring network bandwidth", "Creating a database index", "Compressing images"], answer: 0, explanation: "Empathy maps help teams synthesize user observations and perspectives.", difficulty: "Medium", tags: ["Research"] },
  { question: "What is accessibility in design?", options: ["Making products usable by people with varied abilities", "Using only bright colors", "Reducing all text sizes", "Removing keyboard support"], answer: 0, explanation: "Accessible design considers different abilities and interaction needs.", difficulty: "Medium", tags: ["Accessibility"] },
  { question: "What is a persona?", options: ["A research-informed representation of a user group", "A real customer password", "A CSS framework", "A programming variable"], answer: 0, explanation: "Personas summarize representative user goals, behaviors and needs.", difficulty: "Medium", tags: ["Personas"] },
  { question: "What is an affordance?", options: ["A property suggesting how an object can be used", "A database constraint", "A server response", "An image format"], answer: 0, explanation: "Affordances communicate possible actions through an object's properties.", difficulty: "Medium", tags: ["Interaction Design"] },
  { question: "What is an A/B test?", options: ["Comparing two variants with users or traffic", "Testing two programming languages", "Creating two backups", "Comparing file extensions"], answer: 0, explanation: "A/B testing compares variants to evaluate their effects on a defined outcome.", difficulty: "Hard", tags: ["Experimentation"] },
  { question: "What is cognitive load?", options: ["Mental effort required to process information", "CPU usage", "Image resolution", "Database storage"], answer: 0, explanation: "Cognitive load is the mental effort involved in processing information.", difficulty: "Hard", tags: ["UX Principles"] },
  { question: "What is the purpose of a heuristic evaluation?", options: ["Reviewing an interface against established usability principles", "Measuring server uptime", "Writing production code", "Encrypting user data"], answer: 0, explanation: "Heuristic evaluation identifies usability problems using established principles.", difficulty: "Hard", tags: ["Usability Testing"] }
],

"Frontend Development": [
  { question: "What is frontend development?", options: ["Building the user-facing part of applications", "Managing only database backups", "Configuring physical routers", "Writing operating system kernels"], answer: 0, explanation: "Frontend development builds the interface users interact with.", difficulty: "Easy", tags: ["Frontend Basics"] },
  { question: "Which language structures web page content?", options: ["HTML", "CSS", "SQL", "Bash"], answer: 0, explanation: "HTML provides the structure and meaning of web content.", difficulty: "Easy", tags: ["HTML"] },
  { question: "Which language styles web pages?", options: ["Python", "CSS", "SQL", "C"], answer: 1, explanation: "CSS controls presentation and layout.", difficulty: "Easy", tags: ["CSS"] },
  { question: "Which language adds browser-side interactivity?", options: ["JavaScript", "SQL", "XML only", "Markdown"], answer: 0, explanation: "JavaScript is widely used for browser-side behavior.", difficulty: "Easy", tags: ["JavaScript"] },
  { question: "What is responsive web design?", options: ["Layouts adapting to different viewport sizes", "A page that never changes", "Only mobile app development", "A database technique"], answer: 0, explanation: "Responsive design adapts layout and content to available screen space.", difficulty: "Easy", tags: ["Responsive Design"] },
  { question: "What does DOM stand for?", options: ["Document Object Model", "Data Output Method", "Digital Order Map", "Document Operation Mode"], answer: 0, explanation: "DOM stands for Document Object Model.", difficulty: "Easy", tags: ["DOM"] },
  { question: "What is a browser developer console useful for?", options: ["Debugging and inspecting application behavior", "Editing a database server", "Replacing HTML", "Creating a domain name"], answer: 0, explanation: "The developer console helps inspect logs, errors and runtime behavior.", difficulty: "Easy", tags: ["Debugging"] },
  { question: "What is a REST API commonly used for?", options: ["Communication between client and server resources", "Styling buttons", "Rendering fonts", "Creating image files"], answer: 0, explanation: "REST-style APIs expose resources through HTTP methods and representations.", difficulty: "Medium", tags: ["APIs"] },
  { question: "What is CORS?", options: ["A browser security mechanism governing cross-origin requests", "A CSS animation library", "A database index", "A JavaScript loop"], answer: 0, explanation: "CORS uses HTTP headers to control which origins can access responses.", difficulty: "Medium", tags: ["Web Security"] },
  { question: "What is lazy loading?", options: ["Deferring resource loading until needed", "Loading every resource immediately", "Deleting unused code", "Compressing all JavaScript"], answer: 0, explanation: "Lazy loading delays loading resources until they are likely to be needed.", difficulty: "Medium", tags: ["Performance"] },
  { question: "What is client-side routing?", options: ["Changing displayed views based on URL without a full document navigation", "Routing network packets", "Managing SQL queries", "Changing CSS colors"], answer: 0, explanation: "Client-side routers map URLs to application views within a web app.", difficulty: "Medium", tags: ["Routing"] },
  { question: "What is a bundler used for?", options: ["Combining and transforming application assets for delivery", "Managing physical servers", "Writing SQL schemas", "Creating wireframes"], answer: 0, explanation: "Bundlers process modules and assets into deployable bundles.", difficulty: "Medium", tags: ["Build Tools"] },
  { question: "What is tree shaking?", options: ["Removing unused exports from production bundles", "Deleting HTML tree elements at runtime", "Compressing images", "Sorting CSS rules"], answer: 0, explanation: "Tree shaking removes unused code where static analysis permits.", difficulty: "Hard", tags: ["Optimization"] },
  { question: "What is server-side rendering?", options: ["Generating HTML on the server before sending it to the browser", "Rendering only in CSS", "Executing SQL in the browser", "Creating a local image cache"], answer: 0, explanation: "SSR produces initial HTML on the server for the client to receive.", difficulty: "Hard", tags: ["Rendering"] },
  { question: "What is a Content Security Policy?", options: ["A browser-enforced policy controlling permitted content sources and actions", "A CSS naming convention", "A database backup strategy", "A JavaScript formatter"], answer: 0, explanation: "CSP helps mitigate certain attacks by restricting allowed content sources and execution.", difficulty: "Hard", tags: ["Security"] }
]
}

  

