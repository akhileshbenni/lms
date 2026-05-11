export interface Topic {
  id: string;
  title: string;
  type?: "article" | "video";
  videoUrl?: string;
  embedUrl?: string;
  content: string;
  isCompleted: boolean;
}

export interface Module {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Course {
  id: number;
  title: string;
  status: "Completed" | "Inprogress" | "Upcoming";
  modulesCount: number;
  topicsCount: number;
  mentor: string;
  avatar: string;
  startDate: string;
  type: string;
  progress: number;
  description: string;
  modules: Module[];
}

export const mockCoursesData: Course[] = [
  {
    id: 1,
    title: "LEARN HOW TO BUILD STARTUPS",
    status: "Completed",
    modulesCount: 9,
    topicsCount: 51,
    mentor: "Pratik Gauri",
    avatar: "P",
    startDate: "Feb 9, 2026",
    type: "Academic",
    progress: 100,
    description: "Learn the fundamentals of building a successful startup from scratch, including idea validation, fundraising, and scaling.",
    modules: [
      {
        id: "m1",
        title: "Startup Ideation",
        topics: [
          { id: "t1", title: "Finding the right problem", content: "To build a successful startup, you must first identify a significant problem that people are willing to pay to solve. Look for pain points in your own life or industries you understand well.", isCompleted: true },
          { id: "t2", title: "Market Validation", content: "Before building a product, talk to potential customers. Use surveys, landing pages, and interviews to ensure there is demand.", isCompleted: true }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Python With Generative AI - 2026",
    status: "Completed",
    modulesCount: 2,
    topicsCount: 7,
    mentor: "Sandesh",
    avatar: "S",
    startDate: "Feb 23, 2026",
    type: "Academic",
    progress: 97.0,
    description: "Master Python programming and learn how to integrate powerful Generative AI models into your applications.",
    modules: [
      {
        id: "m1",
        title: "Python Basics",
        topics: [
          { id: "t1", title: "Variables and Data Types", type: "video", embedUrl: "https://www.youtube.com/embed/TqPzwenhMj0?si=cp66pzdRWDtdExug", content: `For the **Python Basics** module, focusing on **Variables and Data Types** is the most critical step. In Python, variables aren't just "boxes" for values; they are "labels" or "references" to objects in memory. This is a key theoretical distinction for students.

---

## Module: Python Basics

### Topic: Variables and Data Types

### 1. Variables: The Concept of Names and References

In many languages, a variable is a container. In Python, a variable is a **name** that points to an **object**.

* **Assignment:** Use the \`=\` operator to bind a name to a value.
* **Dynamic Typing:** You don't need to declare the type (like \`int\` or \`string\`). Python figures it out at runtime.
* **Naming Rules (Identifiers):** * Must start with a letter or underscore (\`_\`).
* Cannot start with a number.
* Case-sensitive (\`age\` vs \`Age\` are different).
* Avoid Python keywords (like \`if\`, \`while\`, \`class\`).



---

### 2. Standard Data Types

Python has several built-in data types that can be categorized into **Scalar** (single value) and **Collection** (multiple values) types.

#### A. Numeric Types

* **\`int\`:** Integers (e.g., \`10\`, \`-5\`, \`1000\`).
* **\`float\`:** Floating-point numbers/decimals (e.g., \`10.5\`, \`3.14\`).
* **\`complex\`:** Numbers with real and imaginary parts (e.g., \`3 + 5j\`).

#### B. Sequence Types

* **\`str\` (String):** Text data wrapped in quotes. Strings in Python are "Immutable" (they cannot be changed after creation).
* **\`list\`:** Ordered, mutable (changeable) collections.
* **\`tuple\`:** Ordered, immutable collections.

#### C. Mapping & Set Types

* **\`dict\` (Dictionary):** Key-value pairs (e.g., \`{"name": "Priya", "age": 20}\`).
* **\`set\`:** Unordered collection of unique items.

#### D. Boolean Type

* **\`bool\`:** Represents logical values: \`True\` or \`False\`.

---

### 3. Mutability vs. Immutability

This is a vital "under-the-hood" concept for students to grasp early on.

* **Mutable Objects:** Can be changed after they are created (e.g., **Lists, Dictionaries, Sets**).
* **Immutable Objects:** Cannot be changed. If you try to modify them, Python actually creates a new object in memory (e.g., **Integers, Floats, Strings, Tuples**).

---

### 4. Type Conversion (Casting)

Sometimes you need to change a variable from one type to another.

* **Implicit Conversion:** Python automatically converts one type to another (e.g., adding an \`int\` to a \`float\` results in a \`float\`).
* **Explicit Conversion:** Using functions like \`int()\`, \`float()\`, \`str()\`, or \`list()\` to manually change types.

---

### 5. Practical Example for the Course

> **Code Snippet:**
> \`\`\`python
> # Assignment and Dynamic Typing
> user_id = 101          # int
> user_name = "Alice"    # str
> is_active = True       # bool
> 
> # Re-assigning to a different type
> user_id = "A101"       # Now it's a string
> 
> \`\`\`
> 
> 

---

### Suggested Hands-on Lab

* **Task 1:** Create variables for a student profile (Name, Age, GPA).
* **Task 2:** Try to add a string and an integer and observe the \`TypeError\`.
* **Task 3:** Fix the error using explicit type casting.

Would you like to continue with **Python Operators** next, or should we refine the **Collection Types** (Lists/Dicts) into their own deep-dive sub-module?`, isCompleted: true },
          { id: "t2", title: "Control Flow", content: "Use if-else statements and for/while loops to control the execution flow of your Python programs.", isCompleted: true }
        ]
      },
      {
        id: "m2",
        title: "Introduction to GenAI",
        topics: [
          { id: "t1", title: "What is Generative AI?", content: "Generative AI refers to artificial intelligence that can generate novel content, such as text, images, or audio, based on patterns learned from training data.", isCompleted: true },
          { id: "t2", title: "Using OpenAI API", content: "To use the OpenAI API in Python, install the `openai` package and provide your API key. You can then make requests to endpoints like chat completions.", isCompleted: false }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "SQL - Across Database",
    status: "Inprogress",
    modulesCount: 10,
    topicsCount: 51,
    mentor: "Sandesh",
    avatar: "S",
    startDate: "Feb 25, 2026",
    type: "Academic",
    progress: 99.8,
    description: "Elevate your data skills with our expert-led course designed for both beginners and seasoned professionals. Discover the essentials of SQL, from fundamental queries to advanced database functions, across two leading platforms. Engage with practical examples, gain real-world skills, and become a proficient SQL developer ready to tackle any data challenge.",
    modules: [
      {
        id: "m1",
        title: "DataBase Essentials",
        topics: [
          { id: "t1", title: "What is a Database?", type: "video", embedUrl: "https://www.youtube.com/embed/xiUTqnI6xk8?si=8NrDBGSwxHp8wPhJ", content: `A database is an organized collection of structured information, or data, typically stored electronically in a computer system. While a simple list of names might be considered "data," a database is designed to manage large amounts of information by allowing for efficient storage, retrieval, and modification.

1. Core Components (The Database Environment)
A database rarely exists in isolation. It is part of a system consisting of four primary elements:

Data: The raw facts and figures stored within the system.

Hardware: The physical devices where data resides (servers, hard drives, SSDs).

Software (DBMS): The Database Management System is the software that interacts with the user, applications, and the database itself to capture and analyze data.

Users: The individuals (Administrators, Developers, or End-users) who interact with the system.

2. Key Database Models
How data is structured depends on the model used. The two most common types are:

Relational Databases (RDBMS)
Data is organized into tables (relations) consisting of rows and columns. Tables are linked using unique identifiers called Keys.

Schema: A fixed structure defined before data is added.

Language: Uses SQL (Structured Query Language).

Examples: MySQL, PostgreSQL, Oracle, Microsoft SQL Server.

Non-Relational Databases (NoSQL)
These are "Schema-less," meaning they can store unstructured or semi-structured data. They are highly scalable and used for big data and real-time web apps.

Types:

Document-oriented: Stores data in JSON-like documents (e.g., MongoDB).

Key-Value: Simple pairs (e.g., Redis).

Graph: Focuses on relationships between data points (e.g., Neo4j).

3. Database Schema and Instances
To understand the theory, you must distinguish between the "blueprint" and the "data":

Schema: The logical design of the entire database. It defines the tables, the fields in each table, and the relationships between them. It is static (rarely changes).

Instance: The actual data stored in the database at a particular moment in time. This is dynamic and changes constantly as data is added or deleted.

4. ACID Properties
For a database to remain reliable, especially during transactions (like a bank transfer), it must follow the ACID acronym:

Atomicity: The "all or nothing" rule. A transaction must be fully completed or not happen at all.

Consistency: Data must follow all validation rules. It moves the database from one valid state to another.

Isolation: Transactions happening at the same time should not interfere with each other.

Durability: Once a transaction is committed, it remains saved even in the event of a system failure (e.g., power outage).

5. Data Normalization
Normalization is the process of organizing data to reduce redundancy (repetition) and improve data integrity. It involves dividing large tables into smaller ones and defining relationships between them.

1NF (First Normal Form): Ensures each column contains atomic (indivisible) values.

2NF: Removes partial dependencies.

3NF: Removes transitive dependencies.

6. Popular Database Languages
DDL (Data Definition Language): Used to define the structure (CREATE, ALTER, DROP).

DML (Data Manipulation Language): Used to manage data within the structure (SELECT, INSERT, UPDATE, DELETE).

DCL (Data Control Language): Used for security and permissions (GRANT, REVOKE).`, isCompleted: true },
          { id: "t2", title: "Relational vs Non-Relational", type: "video", embedUrl: "https://www.youtube.com/embed/E9AgJnsEvG4?si=n9e8qWhtVkWMY9Ak", content: `The debate between Relational (SQL) and Non-Relational (NoSQL) databases is essentially a choice between **structure and predictability** versus **flexibility and scale**.

---

## 1. Relational Databases (SQL)

Relational databases are based on the relational model of data, organized into formal tables.

* **Data Structure:** Data is stored in **tables** with a fixed schema. Every row in a table has the same columns.
* **Relationships:** They use **Foreign Keys** to link data across different tables. This reduces data redundancy (Normalization).
* **Consistency:** They strictly follow **ACID** properties (Atomicity, Consistency, Isolation, Durability). This makes them ideal for complex transactions, like banking systems.
* **Scaling:** They usually scale **Vertically** (increasing the power of a single server, like adding more RAM or CPU).
* **Language:** They use **SQL** (Structured Query Language) for defining and manipulating data.

---

## 2. Non-Relational Databases (NoSQL)

NoSQL databases provide a mechanism for storage and retrieval of data that is modeled in means other than the tabular relations used in relational databases.

* **Data Structure:** They are **schema-less** or have dynamic schemas. Data can be stored as Documents, Key-Value pairs, Graphs, or Wide-columns.
* **Data Variety:** They excel at handling unstructured or semi-structured data (like social media posts, sensor data, or chat logs).
* **Consistency:** Most follow the **BASE** model (Basically Available, Soft state, Eventual consistency) rather than ACID. This prioritizes availability over immediate consistency.
* **Scaling:** They scale **Horizontally** (adding more servers to a cluster), making them better for "Big Data" and massive web traffic.
* **Language:** They use various query languages (like UnQL) or APIs, often specific to the database type (e.g., MongoDB uses a JSON-like query syntax).

---

## 3. The Theoretical Comparison

| Feature | Relational (SQL) | Non-Relational (NoSQL) |
| --- | --- | --- |
| **Model** | Table-based (Rows/Columns) | Document, Key-Value, Graph, Columnar |
| **Schema** | Pre-defined/Fixed | Dynamic/Flexible |
| **Best For** | Complex queries & Transactions | Hierarchical data & Large-scale apps |
| **Scaling** | Vertical (Scale-up) | Horizontal (Scale-out) |
| **Integrity** | High (ACID Compliance) | Variable (Often BASE) |

---

## 4. When to Choose Which?

### Choose Relational if:

* Your data structure is consistent and won't change often.
* Data integrity and consistency are your top priorities (e.g., financial applications).
* You need to perform complex joins and multi-table queries.

### Choose Non-Relational if:

* Your data is unstructured or unpredictable.
* You need to store massive amounts of data across multiple servers.
* Development speed is a priority, and you don't want to be slowed down by rigid schema migrations.

Do you want to see how these theories translate into a practical comparison, perhaps looking at a specific SQL vs. NoSQL tool?`, isCompleted: true }
        ]
      },
      {
        id: "m2",
        title: "Database Schema Design",
        topics: [
          { id: "t1", title: "Normalization", content: "Database normalization is the process of structuring a database to reduce data redundancy and improve data integrity. Normal forms include 1NF, 2NF, and 3NF.", isCompleted: true },
          { id: "t2", title: "Primary and Foreign Keys", content: "A primary key uniquely identifies a record in a table. A foreign key is a field in one table that uniquely identifies a row of another table, establishing a link between the two.", isCompleted: false }
        ]
      },
      {
        id: "m3",
        title: "Database Integrity Management",
        topics: [
          { id: "t1", title: "Entity Integrity", content: "Ensures that each row in a table is a uniquely identifiable entity. This is enforced using Primary Keys.", isCompleted: false },
          { id: "t2", title: "Referential Integrity", content: "Ensures that relationships between tables remain consistent. This is enforced using Foreign Keys.", isCompleted: false }
        ]
      },
      {
        id: "m4",
        title: "SQL Operators",
        topics: [
          { id: "t1", title: "Arithmetic Operators", content: "SQL supports standard arithmetic operators: + (addition), - (subtraction), * (multiplication), / (division), and % (modulo).", isCompleted: false },
          { id: "t2", title: "Logical Operators", content: "Logical operators like AND, OR, and NOT are used in the WHERE clause to filter records based on multiple conditions.", isCompleted: false }
        ]
      },
      {
        id: "m5",
        title: "SQL Functions",
        topics: [
          { id: "t1", title: "Aggregate Functions", content: "Aggregate functions perform a calculation on a set of values and return a single value. Examples include COUNT(), SUM(), AVG(), MIN(), and MAX().", isCompleted: false },
          { id: "t2", title: "String Functions", content: "String functions manipulate text data. Examples include CONCAT(), UPPER(), LOWER(), SUBSTRING(), and LENGTH().", isCompleted: false }
        ]
      },
      {
        id: "m6",
        title: "SQL in Oracle",
        topics: [
          { id: "t1", title: "Oracle specific functions", content: "Oracle database has proprietary functions such as NVL() for handling nulls, and sequences for auto-incrementing IDs.", isCompleted: false }
        ]
      },
      {
        id: "m7",
        title: "Structuring Data with SQL",
        topics: [
          { id: "t1", title: "DDL Commands", content: "Data Definition Language (DDL) commands are used to define the database structure. These include CREATE, ALTER, DROP, and TRUNCATE.", isCompleted: false }
        ]
      },
      {
        id: "m8",
        title: "SQL Commands",
        topics: [
          { id: "t1", title: "DML Commands", content: "Data Manipulation Language (DML) commands are used to manage data within tables. These include INSERT, UPDATE, and DELETE.", isCompleted: false },
          { id: "t2", title: "DQL Commands", content: "Data Query Language (DQL) consists of the SELECT command, used to retrieve data from the database.", isCompleted: false }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Aptitude and Reasoning",
    status: "Inprogress",
    modulesCount: 5,
    topicsCount: 22,
    mentor: "NodeStack",
    avatar: "N",
    startDate: "Mar 1, 2026",
    type: "Academic",
    progress: 44.4,
    description: "Improve your logical thinking and problem-solving skills with this comprehensive aptitude and reasoning course.",
    modules: [
      {
        id: "m1",
        title: "Quantitative Aptitude",
        topics: [
          { id: "t1", title: "Number System", content: "Understanding primes, composites, LCM, and HCF.", isCompleted: true },
          { id: "t2", title: "Percentages", content: "Calculating percentages, profit & loss, and discounts.", isCompleted: false }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Front-End Technologies",
    status: "Inprogress",
    modulesCount: 14,
    topicsCount: 41,
    mentor: "Gamana",
    avatar: "G",
    startDate: "Mar 10, 2026",
    type: "Academic",
    progress: 50.1,
    description: "Learn to build beautiful, responsive user interfaces using modern frontend technologies like HTML, CSS, JavaScript, and React.",
    modules: [
      {
        id: "m1",
        title: "HTML Essentials",
        topics: [
          { id: "t1", title: "Semantic HTML", content: "Using tags like <header>, <nav>, <article>, and <footer> to structure your web pages.", isCompleted: true }
        ]
      },
      {
        id: "m2",
        title: "CSS Styling",
        topics: [
          { id: "t1", title: "Flexbox", content: "A one-dimensional layout method for arranging items in rows or columns.", isCompleted: false },
          { id: "t2", title: "CSS Grid", content: "A two-dimensional layout system for the web.", isCompleted: false }
        ]
      }
    ]
  }
];
