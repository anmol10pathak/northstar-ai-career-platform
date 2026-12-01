
import type { QuestionSeed } from "./pythonQuestions.js";

export const javaQuestions: QuestionSeed[] = [
  {
    question: "Which keyword is used to define a class in Java?",
    options: ["class", "struct", "define", "object"],
    answer: 0,
    explanation: "The class keyword declares a class in Java.",
    difficulty: "Easy",
    tags: ["Java", "Classes"]
  },
  {
    question: "Which method is the entry point of a Java application?",
    options: ["start()", "main()", "run()", "init()"],
    answer: 1,
    explanation: "The main method is the standard entry point of a Java application.",
    difficulty: "Easy",
    tags: ["Java", "Methods"]
  },
  {
    question: "Which data type stores true or false values?",
    options: ["int", "char", "boolean", "float"],
    answer: 2,
    explanation: "The boolean primitive type stores true or false.",
    difficulty: "Easy",
    tags: ["Java", "Data Types"]
  },
  {
    question: "Which keyword creates an object in Java?",
    options: ["class", "new", "this", "static"],
    answer: 1,
    explanation: "The new keyword creates an object and allocates memory for it.",
    difficulty: "Easy",
    tags: ["Java", "Objects"]
  },
  {
    question: "Which symbol terminates most Java statements?",
    options: [":", ".", ";", ","],
    answer: 2,
    explanation: "A semicolon terminates most Java statements.",
    difficulty: "Easy",
    tags: ["Java", "Syntax"]
  },
  {
    question: "Which keyword is used to inherit a class?",
    options: ["implements", "extends", "inherits", "super"],
    answer: 1,
    explanation: "The extends keyword establishes class inheritance.",
    difficulty: "Easy",
    tags: ["Java", "Inheritance"]
  },
  {
    question: "Which keyword prevents a variable from being reassigned?",
    options: ["static", "const", "final", "private"],
    answer: 2,
    explanation: "A final variable can be assigned only once.",
    difficulty: "Easy",
    tags: ["Java", "Keywords"]
  },
  {
    question: "Which package contains the Scanner class?",
    options: ["java.io", "java.util", "java.lang", "java.net"],
    answer: 1,
    explanation: "Scanner is part of the java.util package.",
    difficulty: "Easy",
    tags: ["Java", "Packages"]
  },
  {
    question: "Which operator checks equality between two primitive values?",
    options: ["=", "==", "!=", "equals"],
    answer: 1,
    explanation: "The == operator compares primitive values for equality.",
    difficulty: "Easy",
    tags: ["Java", "Operators"]
  },
  {
    question: "Which loop executes its body at least once?",
    options: ["for", "while", "do-while", "enhanced for"],
    answer: 2,
    explanation: "A do-while loop checks its condition after executing the body.",
    difficulty: "Easy",
    tags: ["Java", "Loops"]
  },
  {
    question: "Which access modifier allows access only within the declaring class?",
    options: ["public", "protected", "private", "default"],
    answer: 2,
    explanation: "Private members are accessible within their declaring class.",
    difficulty: "Easy",
    tags: ["Java", "Access Modifiers"]
  },
  {
    question: "Which keyword refers to the current object?",
    options: ["super", "this", "self", "current"],
    answer: 1,
    explanation: "The this keyword refers to the current object instance.",
    difficulty: "Easy",
    tags: ["Java", "Objects"]
  },
  {
    question: "Which keyword is used to implement an interface?",
    options: ["extends", "implements", "interface", "instanceof"],
    answer: 1,
    explanation: "A class uses implements to provide an interface implementation.",
    difficulty: "Easy",
    tags: ["Java", "Interfaces"]
  },
  {
    question: "Which class is commonly used for mutable strings?",
    options: ["String", "StringBuilder", "Character", "Text"],
    answer: 1,
    explanation: "StringBuilder allows modification of its character sequence.",
    difficulty: "Easy",
    tags: ["Java", "Strings"]
  },
  {
    question: "Which keyword is used to handle exceptions?",
    options: ["catch", "throw", "try", "All of these"],
    answer: 3,
    explanation: "try, catch, and throw are all used in Java exception handling.",
    difficulty: "Easy",
    tags: ["Java", "Exceptions"]
  },
  {
    question: "Which type is the superclass of all Java classes?",
    options: ["Main", "Class", "Object", "System"],
    answer: 2,
    explanation: "java.lang.Object is the root superclass of Java class hierarchies.",
    difficulty: "Easy",
    tags: ["Java", "OOP"]
  },
  {
    question: "What is the default value of an instance boolean field?",
    options: ["true", "false", "null", "0"],
    answer: 1,
    explanation: "Instance boolean fields default to false.",
    difficulty: "Medium",
    tags: ["Java", "Variables"]
  },
  {
    question: "Which collection does not allow duplicate elements?",
    options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
    answer: 2,
    explanation: "A HashSet stores unique elements and does not allow duplicates.",
    difficulty: "Medium",
    tags: ["Java", "Collections"]
  },
  {
    question: "Which interface represents a sequence of elements?",
    options: ["Set", "List", "Map", "Queue"],
    answer: 1,
    explanation: "The List interface represents an ordered sequence of elements.",
    difficulty: "Medium",
    tags: ["Java", "Collections"]
  },
  {
    question: "What does JVM stand for?",
    options: ["Java Variable Method", "Java Virtual Machine", "Joint Virtual Memory", "Java Verified Module"],
    answer: 1,
    explanation: "JVM stands for Java Virtual Machine.",
    difficulty: "Easy",
    tags: ["Java", "JVM"]
  },
  {
    question: "Which keyword invokes a superclass constructor?",
    options: ["this", "parent", "super", "base"],
    answer: 2,
    explanation: "super() invokes a superclass constructor.",
    difficulty: "Medium",
    tags: ["Java", "Inheritance"]
  },
  {
    question: "What is method overloading?",
    options: ["Same method name with different parameter lists", "Changing a return value only", "Using two classes", "Calling a private method"],
    answer: 0,
    explanation: "Overloaded methods share a name but have different parameter lists.",
    difficulty: "Medium",
    tags: ["Java", "Polymorphism"]
  },
  {
    question: "Which keyword makes a member belong to the class rather than an instance?",
    options: ["final", "static", "public", "abstract"],
    answer: 1,
    explanation: "Static members belong to the class itself.",
    difficulty: "Medium",
    tags: ["Java", "Static"]
  },
  {
    question: "Which exception is thrown when an array index is out of range?",
    options: ["IOException", "NullPointerException", "ArrayIndexOutOfBoundsException", "ArithmeticException"],
    answer: 2,
    explanation: "An invalid array index causes ArrayIndexOutOfBoundsException.",
    difficulty: "Medium",
    tags: ["Java", "Exceptions"]
  },
  {
    question: "Which method compares the contents of two strings?",
    options: ["==", "compare", "equals()", "same()"],
    answer: 2,
    explanation: "String equals() compares string contents.",
    difficulty: "Medium",
    tags: ["Java", "Strings"]
  },
  {
    question: "Which collection stores key-value pairs?",
    options: ["List", "Set", "Map", "Stack"],
    answer: 2,
    explanation: "The Map interface stores mappings from keys to values.",
    difficulty: "Medium",
    tags: ["Java", "Collections"]
  },
  {
    question: "Which keyword declares a method without an implementation in an abstract class?",
    options: ["static", "abstract", "virtual", "native"],
    answer: 1,
    explanation: "An abstract method is declared without a method body.",
    difficulty: "Medium",
    tags: ["Java", "Abstraction"]
  },
  {
    question: "Which block executes whether or not an exception occurs?",
    options: ["try", "catch", "finally", "throw"],
    answer: 2,
    explanation: "The finally block normally executes after try and catch processing.",
    difficulty: "Medium",
    tags: ["Java", "Exceptions"]
  },
  {
    question: "Which class provides a resizable array implementation?",
    options: ["HashMap", "ArrayList", "HashSet", "TreeMap"],
    answer: 1,
    explanation: "ArrayList is a resizable-array implementation of List.",
    difficulty: "Easy",
    tags: ["Java", "Collections"]
  },
  {
    question: "What is the result of integer division 7 / 2 in Java?",
    options: ["3.5", "4", "3", "2"],
    answer: 2,
    explanation: "Integer division truncates the fractional part, producing 3.",
    difficulty: "Medium",
    tags: ["Java", "Operators"]
  },
  {
    question: "Which keyword is used to create a thread by extending a class?",
    options: ["Thread", "extends", "implements", "synchronized"],
    answer: 1,
    explanation: "A class can extend Thread and override its run method.",
    difficulty: "Medium",
    tags: ["Java", "Multithreading"]
  },
  {
    question: "Which method starts a new thread of execution?",
    options: ["run()", "execute()", "start()", "init()"],
    answer: 2,
    explanation: "Calling start() schedules a new thread and eventually invokes run().",
    difficulty: "Medium",
    tags: ["Java", "Multithreading"]
  },
  {
    question: "Which keyword can prevent a method from being overridden?",
    options: ["static", "final", "abstract", "volatile"],
    answer: 1,
    explanation: "A final method cannot be overridden by subclasses.",
    difficulty: "Medium",
    tags: ["Java", "Inheritance"]
  },
  {
    question: "Which functional interface accepts one argument and returns a result?",
    options: ["Runnable", "Consumer", "Function", "Supplier"],
    answer: 2,
    explanation: "Function<T,R> accepts a T and produces an R.",
    difficulty: "Hard",
    tags: ["Java", "Functional Programming"]
  },
  {
    question: "Which stream operation transforms each element?",
    options: ["filter()", "map()", "count()", "forEach()"],
    answer: 1,
    explanation: "map() transforms each stream element into another value.",
    difficulty: "Medium",
    tags: ["Java", "Streams"]
  },
  {
    question: "What does the synchronized keyword provide?",
    options: ["Automatic garbage collection", "Mutual exclusion for a critical section", "Faster execution", "Object serialization"],
    answer: 1,
    explanation: "Synchronized controls concurrent access using an object's monitor or class monitor.",
    difficulty: "Hard",
    tags: ["Java", "Concurrency"]
  },
  {
    question: "Which keyword declares a variable whose visibility changes are shared across threads?",
    options: ["transient", "volatile", "native", "strictfp"],
    answer: 1,
    explanation: "Volatile establishes visibility guarantees for reads and writes of a field.",
    difficulty: "Hard",
    tags: ["Java", "Concurrency"]
  },
  {
    question: "Which collection maintains keys in sorted order by default?",
    options: ["HashMap", "LinkedHashMap", "TreeMap", "Hashtable"],
    answer: 2,
    explanation: "TreeMap orders its keys according to their natural ordering or a comparator.",
    difficulty: "Hard",
    tags: ["Java", "Collections"]
  },
  {
    question: "What is the purpose of garbage collection in Java?",
    options: ["Compile source code", "Automatically reclaim memory from unreachable objects", "Encrypt objects", "Create threads"],
    answer: 1,
    explanation: "Garbage collection reclaims heap memory occupied by objects that are no longer reachable.",
    difficulty: "Medium",
    tags: ["Java", "Memory Management"]
  }
];

export const cQuestions: QuestionSeed[] = [
  {
    question: "Who developed the C programming language?",
    options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 1,
    explanation: "Dennis Ritchie developed C at Bell Labs.",
    difficulty: "Easy",
    tags: ["C", "History"]
  },
  {
    question: "Which symbol ends most C statements?",
    options: [":", ";", ".", ","],
    answer: 1,
    explanation: "A semicolon terminates most C statements.",
    difficulty: "Easy",
    tags: ["C", "Syntax"]
  },
  {
    question: "Which function is the usual entry point of a C program?",
    options: ["start()", "main()", "init()", "run()"],
    answer: 1,
    explanation: "Execution of a hosted C program begins in main.",
    difficulty: "Easy",
    tags: ["C", "Functions"]
  },
  {
    question: "Which header declares printf()?",
    options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
    answer: 2,
    explanation: "The stdio.h header declares standard input and output functions such as printf.",
    difficulty: "Easy",
    tags: ["C", "Headers"]
  },
  {
    question: "Which format specifier is commonly used to print an int?",
    options: ["%c", "%d", "%f", "%s"],
    answer: 1,
    explanation: "%d is the standard printf conversion specifier for int.",
    difficulty: "Easy",
    tags: ["C", "Format Specifiers"]
  },
  {
    question: "Which data type stores a single character?",
    options: ["int", "float", "char", "double"],
    answer: 2,
    explanation: "The char type represents a character-sized integer type.",
    difficulty: "Easy",
    tags: ["C", "Data Types"]
  },
  {
    question: "Which operator obtains the address of a variable?",
    options: ["*", "&", "%", "#"],
    answer: 1,
    explanation: "The unary & operator obtains an object's address.",
    difficulty: "Easy",
    tags: ["C", "Pointers"]
  },
  {
    question: "Which operator dereferences a pointer?",
    options: ["&", "*", "->", "."],
    answer: 1,
    explanation: "The unary * operator accesses the object pointed to by a pointer.",
    difficulty: "Easy",
    tags: ["C", "Pointers"]
  },
  {
    question: "Which loop executes its body at least once?",
    options: ["for", "while", "do-while", "None"],
    answer: 2,
    explanation: "A do-while loop evaluates its condition after executing the body.",
    difficulty: "Easy",
    tags: ["C", "Loops"]
  },
  {
    question: "Which keyword declares a constant-qualified variable?",
    options: ["fixed", "constant", "const", "final"],
    answer: 2,
    explanation: "The const qualifier prevents modification through that identifier.",
    difficulty: "Easy",
    tags: ["C", "Keywords"]
  },
  {
    question: "Which statement exits a loop immediately?",
    options: ["continue", "break", "return", "skip"],
    answer: 1,
    explanation: "break terminates the nearest enclosing loop or switch.",
    difficulty: "Easy",
    tags: ["C", "Control Flow"]
  },
  {
    question: "Which statement skips the rest of the current loop iteration?",
    options: ["break", "exit", "continue", "stop"],
    answer: 2,
    explanation: "continue proceeds to the next iteration of the loop.",
    difficulty: "Easy",
    tags: ["C", "Control Flow"]
  },
  {
    question: "Which function reads formatted input from standard input?",
    options: ["printf()", "scanf()", "puts()", "strlen()"],
    answer: 1,
    explanation: "scanf reads formatted input from the standard input stream.",
    difficulty: "Easy",
    tags: ["C", "Input Output"]
  },
  {
    question: "Which header declares strlen()?",
    options: ["stdio.h", "stdlib.h", "string.h", "ctype.h"],
    answer: 2,
    explanation: "The string.h header declares strlen and other string functions.",
    difficulty: "Easy",
    tags: ["C", "Strings"]
  },
  {
    question: "What is the index of the first element in a C array?",
    options: ["1", "-1", "0", "Depends on compiler"],
    answer: 2,
    explanation: "C arrays use zero-based indexing.",
    difficulty: "Easy",
    tags: ["C", "Arrays"]
  },
  {
    question: "Which keyword is used to define a structure?",
    options: ["record", "struct", "class", "union"],
    answer: 1,
    explanation: "The struct keyword defines a structure type.",
    difficulty: "Easy",
    tags: ["C", "Structures"]
  },
  {
    question: "Which operator accesses a structure member through a structure variable?",
    options: ["->", ".", "*", "&"],
    answer: 1,
    explanation: "The dot operator accesses a member through a structure object.",
    difficulty: "Medium",
    tags: ["C", "Structures"]
  },
  {
    question: "Which operator accesses a structure member through a pointer?",
    options: [".", "->", "::", "&"],
    answer: 1,
    explanation: "The arrow operator accesses a member through a structure pointer.",
    difficulty: "Medium",
    tags: ["C", "Pointers"]
  },
  {
    question: "Which function allocates memory dynamically?",
    options: ["printf()", "malloc()", "strlen()", "fopen()"],
    answer: 1,
    explanation: "malloc allocates a requested number of bytes from the heap.",
    difficulty: "Medium",
    tags: ["C", "Dynamic Memory"]
  },
  {
    question: "Which function releases memory allocated dynamically?",
    options: ["delete()", "remove()", "free()", "clear()"],
    answer: 2,
    explanation: "free releases memory allocated by functions such as malloc and calloc.",
    difficulty: "Medium",
    tags: ["C", "Dynamic Memory"]
  },
  {
    question: "Which function allocates memory and initializes it to zero?",
    options: ["malloc()", "calloc()", "realloc()", "free()"],
    answer: 1,
    explanation: "calloc allocates space for an array and initializes its bytes to zero.",
    difficulty: "Medium",
    tags: ["C", "Dynamic Memory"]
  },
  {
    question: "Which function can resize an allocated memory block?",
    options: ["malloc()", "calloc()", "realloc()", "memset()"],
    answer: 2,
    explanation: "realloc changes the size of a previously allocated memory block.",
    difficulty: "Medium",
    tags: ["C", "Dynamic Memory"]
  },
  {
    question: "What does a NULL pointer represent?",
    options: ["A pointer to zero-initialized memory", "A pointer that does not point to a valid object or function", "A pointer to the first array element", "A pointer to a character"],
    answer: 1,
    explanation: "A null pointer is guaranteed not to compare equal to a pointer to any object or function.",
    difficulty: "Medium",
    tags: ["C", "Pointers"]
  },
  {
    question: "Which storage class gives a local variable static storage duration?",
    options: ["auto", "register", "static", "extern"],
    answer: 2,
    explanation: "A static local variable retains its value between function calls.",
    difficulty: "Medium",
    tags: ["C", "Storage Classes"]
  },
  {
    question: "Which keyword declares a variable defined elsewhere?",
    options: ["static", "extern", "register", "auto"],
    answer: 1,
    explanation: "extern declares an identifier with external linkage or refers to a declaration elsewhere, depending on context.",
    difficulty: "Medium",
    tags: ["C", "Storage Classes"]
  },
  {
    question: "What is recursion?",
    options: ["A loop without a condition", "A function calling itself", "A variable changing type", "A pointer storing an array"],
    answer: 1,
    explanation: "Recursion occurs when a function calls itself directly or indirectly.",
    difficulty: "Medium",
    tags: ["C", "Recursion"]
  },
  {
    question: "Which preprocessor directive includes a header file?",
    options: ["#define", "#include", "#ifdef", "#pragma"],
    answer: 1,
    explanation: "#include requests that the preprocessor include a header or source file.",
    difficulty: "Easy",
    tags: ["C", "Preprocessor"]
  },
  {
    question: "Which directive defines a macro?",
    options: ["#include", "#define", "#error", "#line"],
    answer: 1,
    explanation: "#define creates a macro definition.",
    difficulty: "Medium",
    tags: ["C", "Preprocessor"]
  },
  {
    question: "What does sizeof return?",
    options: ["An object's address", "The size in bytes of a type or object", "The number of array elements in every case", "A memory pointer"],
    answer: 1,
    explanation: "sizeof produces the size in bytes of its operand's type.",
    difficulty: "Medium",
    tags: ["C", "Operators"]
  },
  {
    question: "Which function opens a file?",
    options: ["openfile()", "fopen()", "fread()", "fclose()"],
    answer: 1,
    explanation: "fopen opens a file stream using a specified mode.",
    difficulty: "Medium",
    tags: ["C", "File Handling"]
  },
  {
    question: "Which function closes a file stream?",
    options: ["fclose()", "fopen()", "fprintf()", "fseek()"],
    answer: 0,
    explanation: "fclose closes a file stream and flushes buffered output.",
    difficulty: "Medium",
    tags: ["C", "File Handling"]
  },
  {
    question: "Which function reads a character from a file stream?",
    options: ["fputc()", "fgetc()", "fprintf()", "fseek()"],
    answer: 1,
    explanation: "fgetc reads the next character from a stream and returns it as an int.",
    difficulty: "Medium",
    tags: ["C", "File Handling"]
  },
  {
    question: "Which function compares two null-terminated strings?",
    options: ["strcpy()", "strcat()", "strcmp()", "strlen()"],
    answer: 2,
    explanation: "strcmp compares two strings lexicographically.",
    difficulty: "Medium",
    tags: ["C", "Strings"]
  },
  {
    question: "What is a union in C?",
    options: ["A type whose members share the same storage", "A loop structure", "A function pointer", "A type of array"],
    answer: 0,
    explanation: "Union members occupy overlapping storage within the same memory region.",
    difficulty: "Medium",
    tags: ["C", "Unions"]
  },
  {
    question: "Which declaration defines a pointer to a function returning int and taking two int arguments?",
    options: ["int *f(int, int);", "int (*f)(int, int);", "int f*(int, int);", "int (&f)(int, int);"],
    answer: 1,
    explanation: "Parentheses around *f declare f as a pointer to a function.",
    difficulty: "Hard",
    tags: ["C", "Function Pointers"]
  },
  {
    question: "What is the purpose of an enum?",
    options: ["Define named integer constants", "Allocate dynamic memory", "Create a file", "Declare a pointer"],
    answer: 0,
    explanation: "An enumeration defines a set of named integer constant values.",
    difficulty: "Medium",
    tags: ["C", "Enumerations"]
  },
  {
    question: "Which function sets a block of memory bytes to a specified value?",
    options: ["memcpy()", "memset()", "memcmp()", "strncpy()"],
    answer: 1,
    explanation: "memset writes the specified byte value across a memory region.",
    difficulty: "Hard",
    tags: ["C", "Memory"]
  },
  {
    question: "What does the volatile qualifier indicate?",
    options: ["The object can never change", "The object's value may change in ways unknown to the implementation", "The object is always constant", "The object is dynamically allocated"],
    answer: 1,
    explanation: "volatile tells the implementation that accesses to the object are observable and its value may change unexpectedly.",
    difficulty: "Hard",
    tags: ["C", "Qualifiers"]
  },
  {
    question: "What is undefined behavior in C?",
    options: ["Behavior explicitly required by the standard", "Behavior for which the C standard imposes no requirements", "A compile-time warning only", "A runtime exception with a fixed result"],
    answer: 1,
    explanation: "Undefined behavior means the C standard imposes no requirements on the program's behavior.",
    difficulty: "Hard",
    tags: ["C", "C Standard"]
  },
  {
    question: "Which function moves the file position indicator to a specified location?",
    options: ["fseek()", "fopen()", "fclose()", "fputs()"],
    answer: 0,
    explanation: "fseek changes the file position indicator within a stream.",
    difficulty: "Hard",
    tags: ["C", "File Handling"]
  }
];

export const cppQuestions: QuestionSeed[] = [
  {
    question: "Who developed C++?",
    options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Anders Hejlsberg"],
    answer: 1,
    explanation: "Bjarne Stroustrup developed C++ as an extension of C.",
    difficulty: "Easy",
    tags: ["C++", "History"]
  },
  {
    question: "Which keyword declares a class in C++?",
    options: ["struct", "class", "object", "define"],
    answer: 1,
    explanation: "The class keyword defines a class in C++.",
    difficulty: "Easy",
    tags: ["C++", "Classes"]
  },
  {
    question: "Which operator is used for scope resolution?",
    options: [".", "->", "::", ":"],
    answer: 2,
    explanation: "The scope resolution operator :: identifies a name within a particular scope.",
    difficulty: "Easy",
    tags: ["C++", "Operators"]
  },
  {
    question: "Which stream is commonly used for standard output?",
    options: ["cin", "cout", "cerr", "clog"],
    answer: 1,
    explanation: "cout is the standard output stream.",
    difficulty: "Easy",
    tags: ["C++", "Input Output"]
  },
  {
    question: "Which stream is commonly used for standard input?",
    options: ["cout", "cerr", "cin", "clog"],
    answer: 2,
    explanation: "cin is the standard input stream.",
    difficulty: "Easy",
    tags: ["C++", "Input Output"]
  },
  {
    question: "Which header provides cout and cin?",
    options: ["<stdio.h>", "<iostream>", "<string>", "<fstream>"],
    answer: 1,
    explanation: "The iostream header declares standard input and output stream objects.",
    difficulty: "Easy",
    tags: ["C++", "Headers"]
  },
  {
    question: "Which symbol is used to terminate most C++ statements?",
    options: [":", ";", ".", ","],
    answer: 1,
    explanation: "Most C++ statements end with a semicolon.",
    difficulty: "Easy",
    tags: ["C++", "Syntax"]
  },
  {
    question: "Which feature allows multiple functions to share a name with different parameter lists?",
    options: ["Inheritance", "Function overloading", "Encapsulation", "Abstraction"],
    answer: 1,
    explanation: "Function overloading allows functions with the same name but different parameter lists.",
    difficulty: "Easy",
    tags: ["C++", "Polymorphism"]
  },
  {
    question: "Which access specifier makes members accessible from anywhere through an accessible object?",
    options: ["private", "protected", "public", "internal"],
    answer: 2,
    explanation: "Public members can be accessed wherever the object itself is accessible.",
    difficulty: "Easy",
    tags: ["C++", "Access Specifiers"]
  },
  {
    question: "Which access specifier restricts access to the class and its friends?",
    options: ["public", "private", "protected", "global"],
    answer: 1,
    explanation: "Private members are accessible to the class and its friend declarations.",
    difficulty: "Easy",
    tags: ["C++", "Access Specifiers"]
  },
  {
    question: "What is a constructor?",
    options: ["A function that destroys an object", "A special member function used to initialize objects", "A loop statement", "A data type"],
    answer: 1,
    explanation: "A constructor initializes an object when it is created.",
    difficulty: "Easy",
    tags: ["C++", "Constructors"]
  },
  {
    question: "What is the name of a class destructor?",
    options: ["~ClassName()", "delete()", "destroy()", "free()"],
    answer: 0,
    explanation: "A destructor uses the class name preceded by a tilde.",
    difficulty: "Easy",
    tags: ["C++", "Destructors"]
  },
  {
    question: "Which keyword is used for inheritance in C++?",
    options: ["extends", "inherits", "A colon after the class name", "implements"],
    answer: 2,
    explanation: "C++ specifies base classes after a colon in the derived class declaration.",
    difficulty: "Easy",
    tags: ["C++", "Inheritance"]
  },
  {
    question: "Which keyword declares a constant variable?",
    options: ["constant", "final", "const", "fixed"],
    answer: 2,
    explanation: "The const qualifier prevents modification through that variable name.",
    difficulty: "Easy",
    tags: ["C++", "Keywords"]
  },
  {
    question: "Which operator dynamically allocates a single object?",
    options: ["malloc", "new", "create", "alloc"],
    answer: 1,
    explanation: "The new expression allocates storage and initializes an object.",
    difficulty: "Easy",
    tags: ["C++", "Memory Management"]
  },
  {
    question: "Which operator releases an object created with scalar new?",
    options: ["free", "remove", "delete", "clear"],
    answer: 2,
    explanation: "The delete expression destroys an object and releases its storage.",
    difficulty: "Easy",
    tags: ["C++", "Memory Management"]
  },
  {
    question: "Which container stores elements in a dynamic array?",
    options: ["std::map", "std::vector", "std::set", "std::stack"],
    answer: 1,
    explanation: "std::vector is a sequence container that manages a dynamic array.",
    difficulty: "Medium",
    tags: ["C++", "STL"]
  },
  {
    question: "Which container stores unique sorted keys?",
    options: ["vector", "list", "set", "queue"],
    answer: 2,
    explanation: "std::set stores unique keys in sorted order.",
    difficulty: "Medium",
    tags: ["C++", "STL"]
  },
  {
    question: "Which container stores key-value pairs with unique keys?",
    options: ["std::vector", "std::map", "std::stack", "std::array"],
    answer: 1,
    explanation: "std::map stores key-value pairs with unique keys ordered by key.",
    difficulty: "Medium",
    tags: ["C++", "STL"]
  },
  {
    question: "Which keyword supports runtime polymorphism when used in a base-class function declaration?",
    options: ["static", "virtual", "friend", "inline"],
    answer: 1,
    explanation: "Virtual functions support dynamic dispatch through base-class pointers or references.",
    difficulty: "Medium",
    tags: ["C++", "Polymorphism"]
  },
  {
    question: "What is function overriding?",
    options: ["Defining a derived-class function that replaces a virtual base-class implementation", "Using the same variable twice", "Defining two constructors", "Changing a function's return type only"],
    answer: 0,
    explanation: "A derived class can override a virtual function declared in its base class.",
    difficulty: "Medium",
    tags: ["C++", "Inheritance"]
  },
  {
    question: "Which keyword grants a non-member function access to private class members?",
    options: ["public", "friend", "virtual", "static"],
    answer: 1,
    explanation: "A friend declaration grants the specified function access to private and protected members.",
    difficulty: "Medium",
    tags: ["C++", "Friend Functions"]
  },
  {
    question: "What is a reference in C++?",
    options: ["An alias for an existing object", "A dynamically allocated array", "A class destructor", "A preprocessor directive"],
    answer: 0,
    explanation: "A reference is another name for an existing object.",
    difficulty: "Medium",
    tags: ["C++", "References"]
  },
  {
    question: "Which symbol is used to declare a reference?",
    options: ["*", "&", "#", "%"],
    answer: 1,
    explanation: "The ampersand in a declaration introduces a reference type.",
    difficulty: "Medium",
    tags: ["C++", "References"]
  },
  {
    question: "Which keyword introduces a template?",
    options: ["generic", "template", "typename", "class"],
    answer: 1,
    explanation: "The template keyword introduces a template declaration.",
    difficulty: "Medium",
    tags: ["C++", "Templates"]
  },
  {
    question: "Which header provides std::string?",
    options: ["<cstring>", "<string>", "<iostream>", "<vector>"],
    answer: 1,
    explanation: "The string header provides the std::string class.",
    difficulty: "Easy",
    tags: ["C++", "Strings"]
  },
  {
    question: "Which header provides std::sort?",
    options: ["<iostream>", "<algorithm>", "<vector>", "<utility>"],
    answer: 1,
    explanation: "The algorithm header provides sorting and other standard algorithms.",
    difficulty: "Medium",
    tags: ["C++", "Algorithms"]
  },
  {
    question: "Which function-like operation returns the number of elements in a vector?",
    options: ["length()", "count()", "size()", "capacity()"],
    answer: 2,
    explanation: "vector::size() returns the number of elements currently stored.",
    difficulty: "Medium",
    tags: ["C++", "STL"]
  },
  {
    question: "What does the const member function qualifier indicate?",
    options: ["It cannot be called", "It cannot modify ordinary non-mutable data members through this", "It must be static", "It returns a constant integer"],
    answer: 1,
    explanation: "A const member function cannot modify non-mutable data members through the current object.",
    difficulty: "Hard",
    tags: ["C++", "Const Correctness"]
  },
  {
    question: "Which smart pointer represents exclusive ownership?",
    options: ["shared_ptr", "weak_ptr", "unique_ptr", "auto_ptr"],
    answer: 2,
    explanation: "std::unique_ptr provides exclusive ownership of a dynamically managed object.",
    difficulty: "Medium",
    tags: ["C++", "Smart Pointers"]
  },
  {
    question: "Which smart pointer allows shared ownership?",
    options: ["unique_ptr", "shared_ptr", "weak_ptr", "raw_ptr"],
    answer: 1,
    explanation: "std::shared_ptr uses reference counting to manage shared ownership.",
    difficulty: "Medium",
    tags: ["C++", "Smart Pointers"]
  },
  {
    question: "What is the purpose of std::weak_ptr?",
    options: ["To own an object exclusively", "To observe an object managed by shared_ptr without increasing its strong reference count", "To allocate arrays", "To delete all pointers"],
    answer: 1,
    explanation: "weak_ptr provides a non-owning reference to an object managed by shared_ptr.",
    difficulty: "Hard",
    tags: ["C++", "Smart Pointers"]
  },
  {
    question: "Which keyword prevents a virtual function from being overridden further?",
    options: ["final", "const", "static", "explicit"],
    answer: 0,
    explanation: "The final specifier prevents further overriding of a virtual function.",
    difficulty: "Hard",
    tags: ["C++", "Inheritance"]
  },
  {
    question: "What does RAII stand for?",
    options: ["Runtime Allocation in Interfaces", "Resource Acquisition Is Initialization", "Random Access Iterator Implementation", "Resource Allocation Is Iterative"],
    answer: 1,
    explanation: "RAII ties resource lifetime to object lifetime through constructors and destructors.",
    difficulty: "Hard",
    tags: ["C++", "Memory Management"]
  },
  {
    question: "Which cast is primarily intended for checked conversions within class hierarchies involving polymorphic types?",
    options: ["static_cast", "reinterpret_cast", "dynamic_cast", "const_cast"],
    answer: 2,
    explanation: "dynamic_cast performs runtime-checked conversions for suitable polymorphic class hierarchies.",
    difficulty: "Hard",
    tags: ["C++", "Type Casting"]
  },
  {
    question: "What is the purpose of an abstract class?",
    options: ["To prevent all inheritance", "To provide a base type that cannot be instantiated directly", "To store only integers", "To allocate global memory"],
    answer: 1,
    explanation: "A class with at least one pure virtual function is abstract and cannot be instantiated directly.",
    difficulty: "Medium",
    tags: ["C++", "Abstraction"]
  },
  {
    question: "Which declaration makes a virtual function pure?",
    options: ["virtual void show();", "virtual void show() = 0;", "void show() = final;", "pure virtual void show();"],
    answer: 1,
    explanation: "A pure virtual function is declared with = 0.",
    difficulty: "Hard",
    tags: ["C++", "Abstraction"]
  },
  {
    question: "Which standard C++ feature allows automatic type deduction for a variable?",
    options: ["var", "auto", "infer", "dynamic"],
    answer: 1,
    explanation: "The auto keyword lets the compiler deduce a variable's type from its initializer.",
    difficulty: "Medium",
    tags: ["C++", "Modern C++"]
  },
  {
    question: "What does std::move primarily do?",
    options: ["Immediately transfers memory", "Converts an expression to an rvalue reference form to enable move operations", "Deletes an object", "Copies a container"],
    answer: 1,
    explanation: "std::move casts an expression to an rvalue reference category; the actual move depends on the selected operation.",
    difficulty: "Hard",
    tags: ["C++", "Move Semantics"]
  },
  {
    question: "Which feature allows a lambda to capture variables from its surrounding scope?",
    options: ["Capture clause", "Inheritance clause", "Namespace clause", "Template clause"],
    answer: 0,
    explanation: "A lambda capture clause specifies which surrounding variables are captured and how.",
    difficulty: "Hard",
    tags: ["C++", "Lambda"]
  }
];

export const javascriptQuestions: QuestionSeed[] = [
  {
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 1,
    explanation: "let declares a block-scoped variable that can be reassigned.",
    difficulty: "Easy",
    tags: ["JavaScript", "Variables"]
  },
  {
    question: "Which keyword declares a block-scoped binding that cannot be reassigned?",
    options: ["var", "let", "const", "define"],
    answer: 2,
    explanation: "const declares a binding that cannot be reassigned.",
    difficulty: "Easy",
    tags: ["JavaScript", "Variables"]
  },
  {
    question: "Which function prints information to the browser developer console?",
    options: ["alert()", "console.log()", "document.write()", "print()"],
    answer: 1,
    explanation: "console.log() writes messages to the developer console.",
    difficulty: "Easy",
    tags: ["JavaScript", "Debugging"]
  },
  {
    question: "Which operator checks strict equality without type coercion?",
    options: ["=", "==", "===", "!="],
    answer: 2,
    explanation: "The strict equality operator compares values without converting their types.",
    difficulty: "Easy",
    tags: ["JavaScript", "Operators"]
  },
  {
    question: "Which value represents the absence of an assigned value?",
    options: ["null", "undefined", "false", "0"],
    answer: 1,
    explanation: "A variable declared but not assigned a value evaluates to undefined.",
    difficulty: "Easy",
    tags: ["JavaScript", "Data Types"]
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["pop()", "shift()", "push()", "unshift()"],
    answer: 2,
    explanation: "push() appends one or more elements to the end of an array.",
    difficulty: "Easy",
    tags: ["JavaScript", "Arrays"]
  },
  {
    question: "Which method removes the last element from an array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: 1,
    explanation: "pop() removes and returns the last array element.",
    difficulty: "Easy",
    tags: ["JavaScript", "Arrays"]
  },
  {
    question: "Which method converts a JSON string into a JavaScript value?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.read()"],
    answer: 1,
    explanation: "JSON.parse() parses JSON text into a JavaScript value.",
    difficulty: "Easy",
    tags: ["JavaScript", "JSON"]
  },
  {
    question: "Which method converts a JavaScript value into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.encode()"],
    answer: 1,
    explanation: "JSON.stringify() serializes a supported JavaScript value into JSON text.",
    difficulty: "Easy",
    tags: ["JavaScript", "JSON"]
  },
  {
    question: "Which keyword defines a function?",
    options: ["func", "function", "method", "define"],
    answer: 1,
    explanation: "The function keyword declares a function.",
    difficulty: "Easy",
    tags: ["JavaScript", "Functions"]
  },
  {
    question: "Which syntax is used for an arrow function?",
    options: ["function =>", "() =>", "->()", "::()",],
    answer: 1,
    explanation: "Arrow functions use the => token after their parameter list.",
    difficulty: "Easy",
    tags: ["JavaScript", "Arrow Functions"]
  },
  {
    question: "Which method selects an element by its ID?",
    options: ["document.querySelectorAll()", "document.getElementById()", "document.getElementsByClassName()", "document.createElement()"],
    answer: 1,
    explanation: "getElementById() returns the element with the specified ID.",
    difficulty: "Easy",
    tags: ["JavaScript", "DOM"]
  },
  {
    question: "Which method attaches an event listener to an element?",
    options: ["attach()", "addEventListener()", "onEvent()", "listen()"],
    answer: 1,
    explanation: "addEventListener() registers a callback for a specified event.",
    difficulty: "Easy",
    tags: ["JavaScript", "Events"]
  },
  {
    question: "Which array method creates a new array by transforming each element?",
    options: ["filter()", "map()", "forEach()", "reduce()"],
    answer: 1,
    explanation: "map() applies a callback to each element and returns a new array.",
    difficulty: "Easy",
    tags: ["JavaScript", "Array Methods"]
  },
  {
    question: "Which array method keeps only elements that pass a condition?",
    options: ["map()", "filter()", "join()", "findIndex()"],
    answer: 1,
    explanation: "filter() creates a new array containing elements that pass the callback test.",
    difficulty: "Easy",
    tags: ["JavaScript", "Array Methods"]
  },
  {
    question: "Which operator returns the type of a value as a string?",
    options: ["type()", "typeof", "instance()", "kindof"],
    answer: 1,
    explanation: "typeof returns a string indicating the type of its operand.",
    difficulty: "Easy",
    tags: ["JavaScript", "Operators"]
  },
  {
    question: "What does NaN stand for?",
    options: ["No Assigned Number", "Not a Number", "New Array Name", "Negative and Null"],
    answer: 1,
    explanation: "NaN represents a value that indicates an invalid numeric result.",
    difficulty: "Easy",
    tags: ["JavaScript", "Numbers"]
  },
  {
    question: "Which method converts a string to lowercase?",
    options: ["toUpperCase()", "toLowerCase()", "lower()", "caseDown()"],
    answer: 1,
    explanation: "toLowerCase() returns a lowercase version of a string.",
    difficulty: "Easy",
    tags: ["JavaScript", "Strings"]
  },
  {
    question: "Which keyword is used to create a class?",
    options: ["object", "class", "struct", "prototype"],
    answer: 1,
    explanation: "The class keyword defines a JavaScript class.",
    difficulty: "Easy",
    tags: ["JavaScript", "Classes"]
  },
  {
    question: "Which keyword creates a new object instance from a constructor or class?",
    options: ["create", "new", "this", "instance"],
    answer: 1,
    explanation: "The new operator creates an object and invokes its constructor.",
    difficulty: "Easy",
    tags: ["JavaScript", "Objects"]
  },
  {
    question: "What does the this keyword generally refer to?",
    options: ["Always the global object", "A context-dependent value determined by how a function is called", "The parent function only", "The current file"],
    answer: 1,
    explanation: "The value of this depends on the call context, with special rules for arrow functions.",
    difficulty: "Medium",
    tags: ["JavaScript", "This"]
  },
  {
    question: "Which method runs a callback once after a specified delay?",
    options: ["setInterval()", "setTimeout()", "setDelay()", "wait()"],
    answer: 1,
    explanation: "setTimeout schedules a callback to run after a delay.",
    difficulty: "Medium",
    tags: ["JavaScript", "Timers"]
  },
  {
    question: "Which method repeatedly runs a callback at approximately specified intervals?",
    options: ["setTimeout()", "setInterval()", "repeat()", "loop()"],
    answer: 1,
    explanation: "setInterval schedules repeated callback execution at a specified delay.",
    difficulty: "Medium",
    tags: ["JavaScript", "Timers"]
  },
  {
    question: "Which array method combines all elements into a single accumulated value?",
    options: ["map()", "filter()", "reduce()", "slice()"],
    answer: 2,
    explanation: "reduce() processes array elements using an accumulator.",
    difficulty: "Medium",
    tags: ["JavaScript", "Array Methods"]
  },
  {
    question: "Which statement handles errors thrown inside a try block?",
    options: ["if-else", "try-catch", "switch-case", "for-in"],
    answer: 1,
    explanation: "A catch block handles exceptions thrown from its associated try block.",
    difficulty: "Medium",
    tags: ["JavaScript", "Error Handling"]
  },
  {
    question: "Which keyword explicitly throws an exception?",
    options: ["catch", "throw", "error", "raise"],
    answer: 1,
    explanation: "The throw statement throws a user-defined exception value.",
    difficulty: "Medium",
    tags: ["JavaScript", "Error Handling"]
  },
  {
    question: "What does Promise.all() do?",
    options: ["Runs promises sequentially", "Fulfills when all inputs fulfill, or rejects when an input rejects", "Ignores rejected promises", "Cancels all promises"],
    answer: 1,
    explanation: "Promise.all fulfills with all results when every input fulfills and rejects if any input rejects.",
    difficulty: "Medium",
    tags: ["JavaScript", "Promises"]
  },
  {
    question: "Which keyword pauses an async function until a promise settles?",
    options: ["wait", "await", "yield", "pause"],
    answer: 1,
    explanation: "await suspends the async function's progress until the awaited promise settles.",
    difficulty: "Medium",
    tags: ["JavaScript", "Async"]
  },
  {
    question: "What does an async function always return?",
    options: ["A string", "A Promise", "An array", "A callback"],
    answer: 1,
    explanation: "An async function returns a promise that resolves to its returned value or rejects if it throws.",
    difficulty: "Medium",
    tags: ["JavaScript", "Async"]
  },
  {
    question: "Which method creates a shallow copy of part or all of an array without modifying the original?",
    options: ["splice()", "slice()", "pop()", "sort()"],
    answer: 1,
    explanation: "slice() returns a shallow copy of a selected portion of an array.",
    difficulty: "Medium",
    tags: ["JavaScript", "Arrays"]
  },
  {
    question: "Which method changes an array by adding or removing elements in place?",
    options: ["slice()", "splice()", "map()", "concat()"],
    answer: 1,
    explanation: "splice() modifies an array by removing, replacing, or inserting elements.",
    difficulty: "Medium",
    tags: ["JavaScript", "Arrays"]
  },
  {
    question: "What is a closure?",
    options: ["A loop that stops", "A function together with access to its lexical environment", "A class without methods", "A browser event"],
    answer: 1,
    explanation: "A closure retains access to variables from its surrounding lexical scope.",
    difficulty: "Hard",
    tags: ["JavaScript", "Closures"]
  },
  {
    question: "What is event bubbling?",
    options: ["An event moving from an ancestor to descendants", "An event propagating from the target toward ancestors", "An event being deleted", "An event running only once"],
    answer: 1,
    explanation: "In the bubbling phase, an event propagates from its target through ancestor elements.",
    difficulty: "Hard",
    tags: ["JavaScript", "DOM Events"]
  },
  {
    question: "Which method prevents an event's default browser action?",
    options: ["stopPropagation()", "preventDefault()", "cancelBubble()", "stopEvent()"],
    answer: 1,
    explanation: "preventDefault() cancels the default action when the event is cancelable.",
    difficulty: "Medium",
    tags: ["JavaScript", "DOM Events"]
  },
  {
    question: "Which method stops an event from propagating further?",
    options: ["preventDefault()", "stopPropagation()", "stopDefault()", "cancelEvent()"],
    answer: 1,
    explanation: "stopPropagation() prevents further propagation through the event flow.",
    difficulty: "Medium",
    tags: ["JavaScript", "DOM Events"]
  },
  {
    question: "What does the spread syntax do when used with an array?",
    options: ["Deletes its elements", "Expands its iterable elements", "Sorts its elements", "Freezes the array"],
    answer: 1,
    explanation: "Spread syntax expands iterable elements into individual values.",
    difficulty: "Medium",
    tags: ["JavaScript", "ES6"]
  },
  {
    question: "Which syntax provides a default value when destructuring an undefined property?",
    options: ["property || default only", "A default assignment in the destructuring pattern", "The typeof operator", "The delete operator"],
    answer: 1,
    explanation: "Destructuring assignments can specify default values after an equals sign.",
    difficulty: "Hard",
    tags: ["JavaScript", "Destructuring"]
  },
  {
    question: "What does Object.freeze() do?",
    options: ["Deletes an object", "Prevents extensions and makes existing own properties non-configurable and data properties non-writable", "Deep-clones an object", "Converts an object to JSON"],
    answer: 1,
    explanation: "Object.freeze() is shallow and prevents changes to an object's own property descriptors and extensions.",
    difficulty: "Hard",
    tags: ["JavaScript", "Objects"]
  },
  {
    question: "Which storage mechanism normally persists data across browser sessions for an origin?",
    options: ["sessionStorage", "localStorage", "A local variable", "The call stack"],
    answer: 1,
    explanation: "localStorage stores origin-specific key-value data that normally persists across browser sessions.",
    difficulty: "Medium",
    tags: ["JavaScript", "Web Storage"]
  },
  {
    question: "Which API is commonly used to make HTTP requests from modern browsers?",
    options: ["fetch()", "console.log()", "parseInt()", "setTimeout()"],
    answer: 0,
    explanation: "The Fetch API provides the fetch() method for making network requests.",
    difficulty: "Medium",
    tags: ["JavaScript", "Fetch API"]
  },
  {
    question: "What is the result of typeof null in JavaScript?",
    options: ["null", "undefined", "object", "boolean"],
    answer: 2,
    explanation: "typeof null returns object due to a historical language behavior.",
    difficulty: "Hard",
    tags: ["JavaScript", "Type System"]
  }
];
