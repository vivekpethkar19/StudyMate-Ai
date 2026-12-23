export const INPUT_LIMITS = {
  MAX_NOTES_LENGTH: 20000,
  MIN_NOTES_LENGTH: 20,
  MAX_QUESTION_LENGTH: 2000,
  MIN_QUESTION_LENGTH: 5,
  MAX_ANSWER_LENGTH: 10000,
  MIN_ANSWER_LENGTH: 5,
  MAX_TOPIC_LENGTH: 200,
  MIN_TOPIC_LENGTH: 2,
  MAX_SUBJECT_LENGTH: 120,
};

export const EXAMPLE_NOTES = `Photosynthesis is the biochemical process used by plants, algae, and certain bacteria to convert light energy into chemical energy stored in glucose. It takes place inside organelles called chloroplasts, which contain the green pigment chlorophyll.

The overall chemical equation is: 6CO2 + 6H2O + light energy -> C6H12O6 + 6O2.

Photosynthesis occurs in two main stages:
1. Light-Dependent Reactions (in the thylakoid membranes): Chlorophyll absorbs sunlight and splits water molecules (photolysis), releasing oxygen gas (O2) as a byproduct. This stage produces energy-carrying molecules: ATP and NADPH.
2. Light-Independent Reactions / Calvin Cycle (in the stroma): Uses ATP and NADPH generated in stage 1 to fix carbon dioxide (CO2) into glucose (C6H12O6) with the help of the enzyme RuBisCO.

Key limiting factors include light intensity, carbon dioxide concentration, and temperature. If any one of these falls below optimal levels, it slows down the overall rate of photosynthesis. Photosynthesis is essential for life on Earth because it supplies oxygen for aerobic respiration and forms the base of most food chains.`;

export const EXAMPLE_QUIZ_NOTES = `HTTP (Hypertext Transfer Protocol) is an application-layer protocol used for transmitting hypermedia documents such as HTML between web browsers and servers. It follows a stateless client-server model, meaning each request is handled independently without remembering previous requests by default.

To maintain user sessions across requests, web applications commonly use cookies, session IDs, or tokens such as JWT (JSON Web Tokens).

Common HTTP methods include:
- GET: Retrieves data from a server without modifying it (safe and idempotent).
- POST: Submits data to create a new resource or trigger an action (not idempotent).
- PUT: Replaces an existing resource completely (idempotent).
- PATCH: Applies partial modifications to a resource.
- DELETE: Removes a resource (idempotent).

HTTP status code families:
- 2xx (Success): 200 OK, 201 Created, 204 No Content.
- 3xx (Redirection): 301 Moved Permanently, 304 Not Modified.
- 4xx (Client Error): 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests.
- 5xx (Server Error): 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable.

HTTPS adds a layer of TLS encryption on top of HTTP to protect data confidentiality, integrity, and server authenticity during transmission.`;

export const EXAMPLE_ANSWER = {
  question: 'Explain the difference between a stack and a queue in data structures, with one real-world example of each.',
  answer:
    'A stack and a queue are both linear data structures that store elements. The main difference is how items come out. In a stack it is LIFO, meaning last in first out, so the last item you push in is the first one popped out. In a queue it is FIFO, first in first out, so the first item added is the first item removed. A real life example of a stack is undo button in a text editor and a queue example is people standing in line for tickets.',
};

export const EXAMPLE_CONCEPT = {
  topic: 'Gradient Descent',
  subject: 'Machine Learning',
  level: 'Beginner',
};
