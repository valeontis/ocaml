export interface Exercise {
  id: string;
  title: string;
  titleFr?: string;
  description: string;
  descriptionFr?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  categoryFr?: string;
  starterCode: string;
  solution: string;
  tests: string;
  hints: string[];
  hintsFr?: string[];
}

export const exercises: Exercise[] = [
  {
    id: 'factorial',
    title: 'Factorial',
    titleFr: 'Factorielle',
    description: 'Write a recursive function `factorial` that computes n! (n factorial). ',
    descriptionFr: 'Écrivez une fonction récursive `factorial` qui calcule n! (factorielle de n). ',
    difficulty: 'easy',
    category: 'Recursion',
    categoryFr: 'Récursivité',
    starterCode: `(* Write a recursive factorial function *)
let rec factorial n =
  failwith "TODO"`,
    solution: `let rec factorial n =
  if n <= 0 then 1
  else n * factorial (n - 1)`,
    tests: `(* Tests *)
let () =
  assert (factorial 0 = 1);
  assert (factorial 1 = 1);
  assert (factorial 5 = 120);
  assert (factorial 10 = 3628800);
  print_endline "All tests passed!"`,
    hints: [
      'Base case: factorial of 0 is 1',
      'Recursive case: n! = n * (n-1)!',
      'Use pattern matching or if-then-else'
    ],
    hintsFr: [
      'Cas de base : la factorielle de 0 est 1',
      'Cas récursif : n! = n * (n-1)!',
      'Utilisez le filtrage par motif ou if-then-else'
    ]
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Sequence',
    titleFr: 'Suite de Fibonacci',
    description: 'Write a function `fib` that returns the nth Fibonacci number. F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).',
    descriptionFr: 'Écrivez une fonction `fib` qui retourne le n-ième nombre de Fibonacci. F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).',
    difficulty: 'easy',
    category: 'Recursion',
    categoryFr: 'Récursivité',
    starterCode: `(* Write a Fibonacci function *)
let rec fib n =
  failwith "TODO"`,
    solution: `let rec fib n =
  match n with
  | 0 -> 0
  | 1 -> 1
  | n -> fib (n - 1) + fib (n - 2)`,
    tests: `(* Tests *)
let () =
  assert (fib 0 = 0);
  assert (fib 1 = 1);
  assert (fib 10 = 55);
  assert (fib 15 = 610);
  print_endline "All tests passed!"`,
    hints: [
      'Use pattern matching for the base cases (0 and 1)',
      'The recursive case adds the two previous values',
      'This naive implementation is slow for large n'
    ],
    hintsFr: [
      'Utilisez le filtrage par motif pour les cas de base (0 et 1)',
      'Le cas récursif additionne les deux valeurs précédentes',
      'Cette implémentation naïve est lente pour les grands n'
    ]
  },
  {
    id: 'list-sum',
    title: 'Sum of a List',
    titleFr: 'Somme d\'une Liste',
    description: 'Write a function `sum` that computes the sum of all integers in a list.',
    descriptionFr: 'Écrivez une fonction `sum` qui calcule la somme de tous les entiers d\'une liste.',
    difficulty: 'easy',
    category: 'Lists',
    categoryFr: 'Listes',
    starterCode: `(* Sum all elements of a list *)
let rec sum lst =
  failwith "TODO"`,
    solution: `let rec sum lst =
  match lst with
  | [] -> 0
  | x :: xs -> x + sum xs`,
    tests: `(* Tests *)
let () =
  assert (sum [] = 0);
  assert (sum [1] = 1);
  assert (sum [1; 2; 3; 4; 5] = 15);
  assert (sum [-1; 1; -2; 2] = 0);
  print_endline "All tests passed!"`,
    hints: [
      'Use pattern matching on the list',
      'Base case: empty list has sum 0',
      'Recursive case: add the head to the sum of the tail'
    ],
    hintsFr: [
      'Utilisez le filtrage par motif sur la liste',
      'Cas de base : la liste vide a une somme de 0',
      'Cas récursif : ajoutez la tête à la somme de la queue'
    ]
  },
  {
    id: 'list-length',
    title: 'List Length',
    titleFr: 'Longueur d\'une Liste',
    description: 'Write a function `length` that returns the number of elements in a list. Do not use the built-in `List.length`.',
    descriptionFr: 'Écrivez une fonction `length` qui retourne le nombre d\'éléments dans une liste. N\'utilisez pas `List.length`.',
    difficulty: 'easy',
    category: 'Lists',
    categoryFr: 'Listes',
    starterCode: `(* Compute the length of a list *)
let rec length lst =
  failwith "TODO"`,
    solution: `let rec length lst =
  match lst with
  | [] -> 0
  | _ :: xs -> 1 + length xs`,
    tests: `(* Tests *)
let () =
  assert (length [] = 0);
  assert (length [1] = 1);
  assert (length [1; 2; 3; 4; 5] = 5);
  assert (length ["a"; "b"; "c"] = 3);
  print_endline "All tests passed!"`,
    hints: [
      'Pattern match on the list structure',
      'Empty list has length 0',
      'Each cons cell adds 1 to the length'
    ],
    hintsFr: [
      'Filtrez par motif sur la structure de la liste',
      'La liste vide a une longueur de 0',
      'Chaque cellule cons ajoute 1 à la longueur'
    ]
  },
  {
    id: 'list-reverse',
    title: 'Reverse a List',
    titleFr: 'Inverser une Liste',
    description: 'Write a function `reverse` that reverses a list. Try to make it tail-recursive for efficiency.',
    descriptionFr: 'Écrivez une fonction `reverse` qui inverse une liste. Essayez de la rendre récursive terminale pour l\'efficacité.',
    difficulty: 'medium',
    category: 'Lists',
    categoryFr: 'Listes',
    starterCode: `(* Reverse a list *)
let reverse lst =
  failwith "TODO"`,
    solution: `let reverse lst =
  let rec aux acc = function
    | [] -> acc
    | x :: xs -> aux (x :: acc) xs
  in
  aux [] lst`,
    tests: `(* Tests *)
let () =
  assert (reverse [] = []);
  assert (reverse [1] = [1]);
  assert (reverse [1; 2; 3] = [3; 2; 1]);
  assert (reverse ["a"; "b"; "c"; "d"] = ["d"; "c"; "b"; "a"]);
  print_endline "All tests passed!"`,
    hints: [
      'A naive approach prepends each element, but is O(n²)',
      'Use an accumulator to build the reversed list',
      'The accumulator starts empty and builds up the result'
    ],
    hintsFr: [
      'Une approche naïve préfixe chaque élément, mais est en O(n²)',
      'Utilisez un accumulateur pour construire la liste inversée',
      'L\'accumulateur commence vide et construit le résultat'
    ]
  },
  {
    id: 'list-map',
    title: 'Map Function',
    titleFr: 'Fonction Map',
    description: 'Write a function `map` that applies a function to each element of a list and returns a new list with the results.',
    descriptionFr: 'Écrivez une fonction `map` qui applique une fonction à chaque élément d\'une liste et retourne une nouvelle liste avec les résultats.',
    difficulty: 'medium',
    category: 'Higher-Order Functions',
    categoryFr: 'Fonctions d\'Ordre Supérieur',
    starterCode: `(* Apply a function to each element of a list *)
let rec map f lst =
  failwith "TODO"`,
    solution: `let rec map f lst =
  match lst with
  | [] -> []
  | x :: xs -> f x :: map f xs`,
    tests: `(* Tests *)
let () =
  assert (map (fun x -> x * 2) [1; 2; 3] = [2; 4; 6]);
  assert (map String.length ["a"; "bb"; "ccc"] = [1; 2; 3]);
  assert (map (fun x -> x + 1) [] = []);
  print_endline "All tests passed!"`,
    hints: [
      'Pattern match on the list',
      'Apply f to the head and recurse on the tail',
      'Build a new list with the results'
    ],
    hintsFr: [
      'Filtrez par motif sur la liste',
      'Appliquez f à la tête et récursez sur la queue',
      'Construisez une nouvelle liste avec les résultats'
    ]
  },
  {
    id: 'list-filter',
    title: 'Filter Function',
    titleFr: 'Fonction Filter',
    description: 'Write a function `filter` that keeps only the elements of a list that satisfy a predicate.',
    descriptionFr: 'Écrivez une fonction `filter` qui garde seulement les éléments d\'une liste qui satisfont un prédicat.',
    difficulty: 'medium',
    category: 'Higher-Order Functions',
    categoryFr: 'Fonctions d\'Ordre Supérieur',
    starterCode: `(* Keep only elements that satisfy the predicate *)
let rec filter pred lst =
  failwith "TODO"`,
    solution: `let rec filter pred lst =
  match lst with
  | [] -> []
  | x :: xs ->
    if pred x then x :: filter pred xs
    else filter pred xs`,
    tests: `(* Tests *)
let () =
  assert (filter (fun x -> x > 0) [-1; 2; -3; 4] = [2; 4]);
  assert (filter (fun x -> x mod 2 = 0) [1; 2; 3; 4; 5; 6] = [2; 4; 6]);
  assert (filter (fun _ -> true) [1; 2; 3] = [1; 2; 3]);
  assert (filter (fun _ -> false) [1; 2; 3] = []);
  print_endline "All tests passed!"`,
    hints: [
      'Pattern match on the list',
      'If the predicate is true, include the element',
      'If false, skip it and recurse'
    ],
    hintsFr: [
      'Filtrez par motif sur la liste',
      'Si le prédicat est vrai, incluez l\'élément',
      'Si faux, sautez-le et récursez'
    ]
  },
  {
    id: 'list-fold',
    title: 'Fold Left',
    titleFr: 'Pliage à Gauche',
    description: 'Write a function `fold_left f acc [x1; x2; ...; xn]` that reduces a list from left to right using a combining function `f` and an initial accumulator `acc`. It computes `f (... (f (f acc x1) x2) ...) xn`. For example, `fold_left (+) 0 [1; 2; 3]` computes `((0 + 1) + 2) + 3 = 6`. The function `f` takes the accumulator as its first argument and the current element as its second argument.',
    descriptionFr: 'Écrivez une fonction `fold_left f acc [x1; x2; ...; xn]` qui réduit une liste de gauche à droite en utilisant une fonction de combinaison `f` et un accumulateur initial `acc`. Elle calcule `f (... (f (f acc x1) x2) ...) xn`. Par exemple, `fold_left (+) 0 [1; 2; 3]` calcule `((0 + 1) + 2) + 3 = 6`. La fonction `f` prend l\'accumulateur comme premier argument et l\'élément courant comme second argument.',
    difficulty: 'medium',
    category: 'Higher-Order Functions',
    categoryFr: 'Fonctions d\'Ordre Supérieur',
    starterCode: `(* Fold a list from left to right *)
let rec fold_left f acc lst =
  failwith "TODO"`,
    solution: `let rec fold_left f acc lst =
  match lst with
  | [] -> acc
  | x :: xs -> fold_left f (f acc x) xs`,
    tests: `(* Tests *)
let () =
  assert (fold_left (+) 0 [1; 2; 3; 4] = 10);
  assert (fold_left ( * ) 1 [1; 2; 3; 4] = 24);
  assert (fold_left (fun acc x -> x :: acc) [] [1; 2; 3] = [3; 2; 1]);
  print_endline "All tests passed!"`,
    hints: [
      'Base case: return the accumulator when list is empty',
      'Recursive case: apply f to acc and head, use result as new acc',
      'fold_left is tail-recursive'
    ],
    hintsFr: [
      'Cas de base : retournez l\'accumulateur quand la liste est vide',
      'Cas récursif : appliquez f à acc et la tête, utilisez le résultat comme nouvel acc',
      'fold_left est récursif terminal'
    ]
  },
  {
    id: 'tuple-sum-swap',
    title: 'Sum and Swap a Pair',
    titleFr: 'Sommer et permuter une paire',
    description: `Write \`sum_pair : int * int -> int\`, which returns the sum of the two integers in a pair. Then write \`swap : 'a * 'b -> 'b * 'a\`, which returns the same pair with its components reversed. Use tuple unpacking with \`let a, b = pair\`.`,
    descriptionFr: `Écrivez \`sum_pair : int * int -> int\`, qui retourne la somme des deux entiers d’une paire. Écrivez ensuite \`swap : 'a * 'b -> 'b * 'a\`, qui retourne la même paire avec ses composantes inversées. Utilisez le déballage d’un tuple avec \`let a, b = pair\`.`,
    difficulty: 'easy',
    category: 'Tuples',
    categoryFr: 'Tuples',
    starterCode: `(* Unpack a tuple with let *)
let sum_pair pair =
  failwith "TODO"

let swap pair =
  failwith "TODO"`,
    solution: `let sum_pair pair =
  let a, b = pair in
  a + b

let swap pair =
  let a, b = pair in
  (b, a)`,
    tests: `(* Tests *)
let () =
  assert (sum_pair (2, 3) = 5);
  assert (sum_pair (-4, 10) = 6);
  assert (swap (1, 2) = (2, 1));
  assert (swap ("left", true) = (true, "left"));
  let original = (7, 9) in
  assert (swap (swap original) = original);
  print_endline "All tests passed!"`,
    hints: [
      'Use `let a, b = pair in ...` to give names to both components.',
      'After unpacking, `a` is the first element and `b` is the second.',
      'To swap a pair, rebuild it as `(b, a)`.'
    ],
    hintsFr: [
      'Utilisez `let a, b = pair in ...` pour donner un nom aux deux composantes.',
      'Après le déballage, `a` est le premier élément et `b` le second.',
      'Pour permuter une paire, reconstruisez-la sous la forme `(b, a)`.'
    ]
  },
  {
    id: 'tuple-translate-vector',
    title: 'Translate a Point with a Vector',
    titleFr: 'Déplacer un point avec un vecteur',
    description: 'Represent a point as a tuple `(x, y)`. Write `translate : int * int -> int * int -> int * int` so that `translate (x, y) (dx, dy)` returns `(x + dx, y + dy)`. Define the function with tuple patterns directly in its parameters: `let translate (x, y) (dx, dy) = ...`.',
    descriptionFr: 'Représentez un point par le tuple `(x, y)`. Écrivez `translate : int * int -> int * int -> int * int` de sorte que `translate (x, y) (dx, dy)` retourne `(x + dx, y + dy)`. Définissez la fonction avec des motifs de tuple directement dans ses paramètres : `let translate (x, y) (dx, dy) = ...`.',
    difficulty: 'easy',
    category: 'Tuples',
    categoryFr: 'Tuples',
    starterCode: `(* Destructure tuples directly in the parameters *)
let translate point delta =
  failwith "TODO"`,
    solution: `let translate (x, y) (dx, dy) =
  (x + dx, y + dy)`,
    tests: `(* Tests *)
let () =
  assert (translate (0, 0) (0, 0) = (0, 0));
  assert (translate (1, 2) (3, -1) = (4, 1));
  assert (translate (-5, 4) (2, 3) = (-3, 7));
  assert (translate (10, -10) (-10, 10) = (0, 0));
  print_endline "All tests passed!"`,
    hints: [
      'A function parameter can itself be a tuple pattern.',
      'The first tuple gives the starting coordinates.',
      'The second tuple gives what must be added to x and y.'
    ],
    hintsFr: [
      'Un paramètre de fonction peut lui-même être un motif de tuple.',
      'Le premier tuple donne les coordonnées de départ.',
      'Le second tuple indique ce qu’il faut ajouter à x et à y.'
    ]
  },
  {
    id: 'tuple-quadrant',
    title: 'Find the Quadrant',
    titleFr: 'Trouver le quadrant',
    description: 'Write `quadrant : int * int -> string` for a point `(x, y)`. Return `"origin"` for `(0, 0)`, `"x-axis"` when `y = 0` but `x <> 0`, `"y-axis"` when `x = 0` but `y <> 0`, `"I"` when `x > 0` and `y > 0`, `"II"` when `x < 0` and `y > 0`, `"III"` when `x < 0` and `y < 0`, and `"IV"` when `x > 0` and `y < 0`. Use `match` on the tuple.',
    descriptionFr: 'Écrivez `quadrant : int * int -> string` pour un point `(x, y)`. Retournez `"origin"` pour `(0, 0)`, `"x-axis"` quand `y = 0` mais `x <> 0`, `"y-axis"` quand `x = 0` mais `y <> 0`, `"I"` quand `x > 0` et `y > 0`, `"II"` quand `x < 0` et `y > 0`, `"III"` quand `x < 0` et `y < 0`, et `"IV"` quand `x > 0` et `y < 0`. Utilisez `match` sur le tuple.',
    difficulty: 'medium',
    category: 'Tuples',
    categoryFr: 'Tuples',
    starterCode: `(* Match on a tuple to distinguish cases *)
let quadrant point =
  failwith "TODO"`,
    solution: `let quadrant point =
  match point with
  | (0, 0) -> "origin"
  | (x, 0) when x <> 0 -> "x-axis"
  | (0, y) when y <> 0 -> "y-axis"
  | (x, y) when x > 0 && y > 0 -> "I"
  | (x, y) when x < 0 && y > 0 -> "II"
  | (x, y) when x < 0 && y < 0 -> "III"
  | _ -> "IV"`,
    tests: `(* Tests *)
let () =
  assert (quadrant (0, 0) = "origin");
  assert (quadrant (3, 0) = "x-axis");
  assert (quadrant (0, -2) = "y-axis");
  assert (quadrant (4, 5) = "I");
  assert (quadrant (-4, 5) = "II");
  assert (quadrant (-4, -5) = "III");
  assert (quadrant (4, -5) = "IV");
  print_endline "All tests passed!"`,
    hints: [
      'Start with the most specific tuple patterns such as `(0, 0)`.',
      'Guards (`when ...`) help distinguish axes from quadrants.',
      'A final fallback case can cover the remaining quadrant.'
    ],
    hintsFr: [
      'Commencez par les motifs de tuple les plus spécifiques comme `(0, 0)`.',
      'Les gardes (`when ...`) aident à distinguer les axes des quadrants.',
      'Un dernier cas générique peut couvrir le quadrant restant.'
    ]
  },
  // Union types and records
  {
    id: 'union-traffic-light',
    title: 'Traffic Lights',
    titleFr: 'Feux de circulation',
    description: 'The union type `light` represents a traffic light. Write `next_light : light -> light` for the cycle Red → Green → Orange → Red, then `can_go : light -> bool`, which is true only for Green. For example, `next_light Orange` returns `Red`.',
    descriptionFr: 'Le type union `light` représente un feu de circulation. Écrivez `next_light : light -> light` pour le cycle Red → Green → Orange → Red, puis `can_go : light -> bool`, qui vaut vrai uniquement pour Green. Par exemple, `next_light Orange` retourne `Red`.',
    difficulty: 'easy',
    category: 'Union Types',
    categoryFr: 'Types union',
    starterCode: `type light = Red | Green | Orange

let next_light light =
  failwith "TODO"

let can_go light =
  failwith "TODO"`,
    solution: `type light = Red | Green | Orange

let next_light light =
  match light with
  | Red -> Green
  | Green -> Orange
  | Orange -> Red

let can_go light =
  match light with
  | Green -> true
  | Red | Orange -> false`,
    tests: `(* Tests *)
let () =
  assert (next_light Red = Green);
  assert (next_light Green = Orange);
  assert (next_light Orange = Red);
  assert (can_go Red = false);
  assert (can_go Green = true);
  assert (can_go Orange = false);
  print_endline "All tests passed!"`,
    hints: [
      'Use `match light with` to inspect the constructor.',
      'Cover all three constructors in `next_light`.',
      'The pattern `Red | Orange` groups two cases with the same result.'
    ],
    hintsFr: [
      'Utilisez `match light with` pour examiner le constructeur.',
      'Traitez les trois constructeurs dans `next_light`.',
      'Le motif `Red | Orange` regroupe deux cas donnant le même résultat.'
    ]
  },
  {
    id: 'union-shape-area',
    title: 'Area of a Shape',
    titleFr: 'Aire d’une forme',
    description: 'The union type `shape` carries dimensions: a square side, rectangle width and height, or circle radius. Write `area : shape -> float`. Dimensions are nonnegative; use `Float.pi` for π. For example, `area (Rectangle (3., 4.))` returns `12.`.',
    descriptionFr: 'Le type union `shape` contient des dimensions : côté d’un carré, largeur et hauteur d’un rectangle, ou rayon d’un cercle. Écrivez `area : shape -> float`. Les dimensions sont positives ou nulles ; utilisez `Float.pi` pour π. Par exemple, `area (Rectangle (3., 4.))` retourne `12.`.',
    difficulty: 'easy',
    category: 'Union Types',
    categoryFr: 'Types union',
    starterCode: `type shape =
  | Square of float
  | Rectangle of float * float
  | Circle of float

let area shape =
  failwith "TODO"`,
    solution: `type shape =
  | Square of float
  | Rectangle of float * float
  | Circle of float

let area shape =
  match shape with
  | Square side -> side *. side
  | Rectangle (width, height) -> width *. height
  | Circle radius -> Float.pi *. radius *. radius`,
    tests: `(* Tests *)
let () =
  assert (area (Square 3.) = 9.);
  assert (area (Rectangle (3., 4.)) = 12.);
  assert (area (Rectangle (2.5, 4.)) = 10.);
  assert (abs_float (area (Circle 2.) -. 4. *. Float.pi) < 1e-9);
  assert (area (Square 0.) = 0.);
  assert (area (Rectangle (0., 5.)) = 0.);
  assert (area (Circle 0.) = 0.);
  print_endline "All tests passed!"`,
    hints: [
      'Match each constructor to extract its dimensions.',
      'Use `*.` to multiply floating-point numbers.',
      'The area of a circle is π times the square of its radius.'
    ],
    hintsFr: [
      'Filtrez chaque constructeur pour extraire ses dimensions.',
      'Utilisez `*.` pour multiplier des flottants.',
      'L’aire d’un cercle vaut π multiplié par le carré du rayon.'
    ]
  },
  {
    id: 'union-expression-eval',
    title: 'Evaluate an Expression',
    titleFr: 'Évaluer une expression',
    description: 'The recursive union type `expr` represents integer expressions. Write `eval : expr -> int`: `Int` holds a value, `Add` adds two expressions, `Mul` multiplies them and `Neg` negates an expression. For example, `eval (Mul (Int 3, Add (Int 1, Int 2)))` returns `9`.',
    descriptionFr: 'Le type union récursif `expr` représente des expressions entières. Écrivez `eval : expr -> int` : `Int` contient une valeur, `Add` additionne deux expressions, `Mul` les multiplie et `Neg` prend l’opposé d’une expression. Par exemple, `eval (Mul (Int 3, Add (Int 1, Int 2)))` retourne `9`.',
    difficulty: 'medium',
    category: 'Union Types',
    categoryFr: 'Types union',
    starterCode: `type expr =
  | Int of int
  | Add of expr * expr
  | Mul of expr * expr
  | Neg of expr

let rec eval expression =
  failwith "TODO"`,
    solution: `type expr =
  | Int of int
  | Add of expr * expr
  | Mul of expr * expr
  | Neg of expr

let rec eval expression =
  match expression with
  | Int n -> n
  | Add (left, right) -> eval left + eval right
  | Mul (left, right) -> eval left * eval right
  | Neg inner -> -(eval inner)`,
    tests: `(* Tests *)
let () =
  assert (eval (Int 0) = 0);
  assert (eval (Int (-7)) = -7);
  assert (eval (Add (Int 2, Int 5)) = 7);
  assert (eval (Mul (Int 3, Add (Int 1, Int 2))) = 9);
  assert (eval (Neg (Int 4)) = -4);
  assert (eval (Neg (Neg (Int 4))) = 4);
  assert (eval (Add (Neg (Mul (Int 2, Int 3)), Int 1)) = -5);
  assert (eval (Mul (Int 0, Neg (Int 8))) = 0);
  print_endline "All tests passed!"`,
    hints: [
      'An `Int` is the base case.',
      'Recursively evaluate both operands of `Add` and `Mul`.',
      '`Neg inner` returns the opposite of `eval inner`.'
    ],
    hintsFr: [
      'Un constructeur `Int` constitue le cas de base.',
      'Évaluez récursivement les deux opérandes de `Add` et `Mul`.',
      '`Neg inner` retourne l’opposé de `eval inner`.'
    ]
  },
  {
    id: 'record-point',
    title: 'Create and Translate a Point',
    titleFr: 'Créer et déplacer un point',
    description: 'Using the record type `point`, write `make_point : float -> float -> point` and `translate : point -> float -> float -> point`. Translation adds dx to x and dy to y and returns a new point. For example, translating (1., 2.) by (3., -1.) gives (4., 1.).',
    descriptionFr: 'Avec le type enregistrement `point`, écrivez `make_point : float -> float -> point` et `translate : point -> float -> float -> point`. La translation ajoute dx à x et dy à y et retourne un nouveau point. Par exemple, déplacer (1., 2.) de (3., -1.) donne (4., 1.).',
    difficulty: 'easy',
    category: 'Records',
    categoryFr: 'Enregistrements',
    starterCode: `type point = { x : float; y : float }

let make_point x y =
  failwith "TODO"

let translate point dx dy =
  failwith "TODO"`,
    solution: `type point = { x : float; y : float }

let make_point x y = { x = x; y = y }

let translate point dx dy =
  { x = point.x +. dx; y = point.y +. dy }`,
    tests: `(* Tests *)
let () =
  let origin = make_point 0. 0. in
  assert (origin.x = 0.);
  assert (origin.y = 0.);
  let p = make_point 1. 2. in
  assert (p.x = 1.);
  assert (p.y = 2.);
  let moved = translate p 3. (-1.) in
  assert (moved.x = 4.);
  assert (moved.y = 1.);
  assert (translate p 0. 0. = p);
  let negative = translate origin (-2.5) (-3.) in
  assert (negative.x = -2.5);
  assert (negative.y = -3.);
  assert (p.x = 1.);
  assert (p.y = 2.);
  print_endline "All tests passed!"`,
    hints: [
      'Construct a record with `{ x = ...; y = ... }`.',
      'Read fields with `point.x` and `point.y`.',
      'Use `+.` for floating-point addition.'
    ],
    hintsFr: [
      'Construisez un enregistrement avec `{ x = ...; y = ... }`.',
      'Accédez aux champs avec `point.x` et `point.y`.',
      'Utilisez `+.` pour additionner des flottants.'
    ]
  },
  {
    id: 'record-student',
    title: 'Update a Student Record',
    titleFr: 'Mettre à jour une fiche étudiant',
    description: 'Write `add_grade : student -> int -> student`, which returns a new record with the grade prepended to `grades` and the name preserved. Grades are integers from 0 to 20. Then write `average : student -> float option`, returning `None` when there are no grades. For grades [12; 15], return `Some 13.5`.',
    descriptionFr: 'Écrivez `add_grade : student -> int -> student`, qui retourne un nouvel enregistrement avec la note ajoutée en tête de `grades` et le nom conservé. Les notes sont des entiers entre 0 et 20. Écrivez ensuite `average : student -> float option`, qui retourne `None` en l’absence de notes. Pour les notes [12; 15], retournez `Some 13.5`.',
    difficulty: 'medium',
    category: 'Records',
    categoryFr: 'Enregistrements',
    starterCode: `type student = { name : string; grades : int list }

let add_grade student grade =
  failwith "TODO"

let average student =
  failwith "TODO"`,
    solution: `type student = { name : string; grades : int list }

let add_grade student grade =
  { student with grades = grade :: student.grades }

let average student =
  match student.grades with
  | [] -> None
  | grades ->
    let total = List.fold_left (+) 0 grades in
    Some (float_of_int total /. float_of_int (List.length grades))`,
    tests: `(* Tests *)
let () =
  let student = { name = "Ada"; grades = [12; 15] } in
  let updated = add_grade student 18 in
  assert (updated.name = "Ada");
  assert (updated.grades = [18; 12; 15]);
  assert (student.grades = [12; 15]);
  assert (average student = Some 13.5);
  assert (average updated = Some 15.);
  let empty = { name = "Sam"; grades = [] } in
  assert (average empty = None);
  let first = add_grade empty 0 in
  assert (first.name = "Sam");
  assert (first.grades = [0]);
  assert (average first = Some 0.);
  assert (average (add_grade empty 20) = Some 20.);
  assert (empty.grades = []);
  print_endline "All tests passed!"`,
    hints: [
      'Use `{ student with grades = ... }` to preserve other fields.',
      'Handle the empty list before dividing.',
      'Convert the sum and count with `float_of_int` before using `/.`.'
    ],
    hintsFr: [
      'Utilisez `{ student with grades = ... }` pour conserver les autres champs.',
      'Traitez la liste vide avant de diviser.',
      'Convertissez la somme et l’effectif avec `float_of_int` avant d’utiliser `/.`.'
    ]
  },
  {
    id: 'record-library-loan',
    title: 'Borrow and Return a Book',
    titleFr: 'Emprunter et rendre un livre',
    description: 'Combine records and union types to manage a book. Write `borrow : book -> string -> book option`: an Available book becomes Borrowed with the borrower name and is returned inside Some; an already borrowed book gives None. Write `return_book : book -> book`, setting its status to Available even if it was already available. Preserve the title and the original record.',
    descriptionFr: 'Combinez enregistrements et types union pour gérer un livre. Écrivez `borrow : book -> string -> book option` : un livre Available devient Borrowed avec le nom de l’emprunteur et est retourné dans Some ; un livre déjà emprunté donne None. Écrivez `return_book : book -> book`, qui remet son statut à Available, même s’il était déjà disponible. Conservez le titre et l’enregistrement initial.',
    difficulty: 'medium',
    category: 'Records',
    categoryFr: 'Enregistrements',
    starterCode: `type status = Available | Borrowed of string

type book = { title : string; status : status }

let borrow book borrower =
  failwith "TODO"

let return_book book =
  failwith "TODO"`,
    solution: `type status = Available | Borrowed of string

type book = { title : string; status : status }

let borrow book borrower =
  match book.status with
  | Available -> Some { book with status = Borrowed borrower }
  | Borrowed _ -> None

let return_book book =
  { book with status = Available }`,
    tests: `(* Tests *)
let () =
  let book = { title = "OCaml"; status = Available } in
  let loan = match borrow book "Ada" with
    | Some loan -> loan
    | None -> failwith "An available book must be borrowable"
  in
  assert (loan.title = "OCaml");
  assert (loan.status = Borrowed "Ada");
  assert (book.status = Available);
  assert (borrow loan "Sam" = None);
  assert (borrow loan "Ada" = None);
  let returned = return_book loan in
  assert (returned.title = "OCaml");
  assert (returned.status = Available);
  assert (loan.status = Borrowed "Ada");
  assert (return_book book = book);
  let other = { title = "Algorithms"; status = Available } in
  let second = match borrow other "Sam" with
    | Some loan -> loan
    | None -> failwith "An available book must be borrowable"
  in
  assert (second.title = "Algorithms");
  assert (second.status = Borrowed "Sam");
  assert (borrow returned "Sam" = borrow book "Sam");
  print_endline "All tests passed!"`,
    hints: [
      'Pattern match on `book.status`.',
      'Use a record update inside `Some` for a successful loan.',
      '`Borrowed _` matches any borrower; returning a book simply replaces its status.'
    ],
    hintsFr: [
      'Effectuez un filtrage par motif sur `book.status`.',
      'Placez une copie mise à jour de l’enregistrement dans `Some` pour un emprunt réussi.',
      '`Borrowed _` accepte tout emprunteur ; rendre un livre remplace simplement son statut.'
    ]
  },
  {
    id: 'binary-tree',
    title: 'Binary Tree Size',
    titleFr: 'Taille d\'un Arbre Binaire',
    description: 'Define a binary tree type and write a function `size` that counts the number of nodes in the tree.',
    descriptionFr: 'Définissez un type d\'arbre binaire et écrivez une fonction `size` qui compte le nombre de nœuds dans l\'arbre.',
    difficulty: 'medium',
    category: 'Trees',
    categoryFr: 'Arbres',
    starterCode: `(* Define a binary tree type *)
type 'a tree =
  | Empty
  | Node of 'a * 'a tree * 'a tree

(* Count the number of nodes *)
let rec size tree =
  failwith "TODO"`,
    solution: `type 'a tree =
  | Empty
  | Node of 'a * 'a tree * 'a tree

let rec size tree =
  match tree with
  | Empty -> 0
  | Node (_, left, right) -> 1 + size left + size right`,
    tests: `(* Tests *)
let () =
  assert (size Empty = 0);
  assert (size (Node (1, Empty, Empty)) = 1);
  assert (size (Node (1, Node (2, Empty, Empty), Node (3, Empty, Empty))) = 3);
  let big_tree = Node (1, 
    Node (2, Node (4, Empty, Empty), Empty),
    Node (3, Empty, Node (5, Empty, Empty))) in
  assert (size big_tree = 5);
  print_endline "All tests passed!"`,
    hints: [
      'Pattern match on Empty and Node',
      'Empty tree has size 0',
      'Node contributes 1 plus sizes of subtrees'
    ],
    hintsFr: [
      'Filtrez par motif sur Empty et Node',
      'L\'arbre vide a une taille de 0',
      'Un nœud contribue 1 plus les tailles des sous-arbres'
    ]
  },
  {
    id: 'tree-height',
    title: 'Binary Tree Height',
    titleFr: 'Hauteur d\'un Arbre Binaire',
    description: 'Write a function `height` that computes the height of a binary tree. An empty tree has height 0.',
    descriptionFr: 'Écrivez une fonction `height` qui calcule la hauteur d\'un arbre binaire. Un arbre vide a une hauteur de 0.',
    difficulty: 'medium',
    category: 'Trees',
    categoryFr: 'Arbres',
    starterCode: `type 'a tree =
  | Empty
  | Node of 'a * 'a tree * 'a tree

(* Compute the height of a tree *)
let rec height tree =
  failwith "TODO"`,
    solution: `type 'a tree =
  | Empty
  | Node of 'a * 'a tree * 'a tree

let rec height tree =
  match tree with
  | Empty -> 0
  | Node (_, left, right) -> 1 + max (height left) (height right)`,
    tests: `(* Tests *)
let () =
  assert (height Empty = 0);
  assert (height (Node (1, Empty, Empty)) = 1);
  assert (height (Node (1, Node (2, Empty, Empty), Empty)) = 2);
  let deep_tree = Node (1, Node (2, Node (3, Node (4, Empty, Empty), Empty), Empty), Empty) in
  assert (height deep_tree = 4);
  print_endline "All tests passed!"`,
    hints: [
      'Empty tree has height 0',
      'Height is 1 plus the maximum height of subtrees',
      'Use the max function to find the larger subtree height'
    ],
    hintsFr: [
      'L\'arbre vide a une hauteur de 0',
      'La hauteur est 1 plus la hauteur maximale des sous-arbres',
      'Utilisez la fonction max pour trouver la plus grande hauteur'
    ]
  },
  {
    id: 'option-bind',
    title: 'Option Bind',
    titleFr: 'Liaison Option',
    description: 'Write a function `bind opt f` (also known as flatMap or `>>=`) for the `option` type that chains optional computations. If `opt` is `None`, return `None`. If `opt` is `Some x`, apply `f` to `x` and return the result. Note that `f` itself returns an `option`, so `bind` "flattens" the result (avoids `Some (Some x)`). This is useful for chaining operations that may fail. For example: `bind (Some 5) (fun x -> if x > 0 then Some (x * 2) else None)` returns `Some 10`.',
    descriptionFr: 'Écrivez une fonction `bind opt f` (aussi connue sous le nom de flatMap ou `>>=`) pour le type `option` qui chaîne des calculs optionnels. Si `opt` est `None`, retournez `None`. Si `opt` est `Some x`, appliquez `f` à `x` et retournez le résultat. Notez que `f` retourne elle-même une `option`, donc `bind` "aplatit" le résultat (évite `Some (Some x)`). Cela permet de chaîner des opérations qui peuvent échouer. Par exemple : `bind (Some 5) (fun x -> if x > 0 then Some (x * 2) else None)` retourne `Some 10`.',
    difficulty: 'medium',
    category: 'Options',
    categoryFr: 'Options',
    starterCode: `(* Bind for option type *)
let bind opt f =
  failwith "TODO"`,
    solution: `let bind opt f =
  match opt with
  | None -> None
  | Some x -> f x`,
    tests: `(* Tests *)
let safe_div x y = if y = 0 then None else Some (x / y)

let () =
  assert (bind (Some 10) (fun x -> Some (x * 2)) = Some 20);
  assert (bind None (fun x -> Some (x * 2)) = None);
  assert (bind (Some 10) (safe_div 100) = Some 10);
  assert (bind (Some 0) (safe_div 100) = None);
  print_endline "All tests passed!"`,
    hints: [
      'If opt is `None`, return `None`',
      'If opt is `Some x`, apply `f` to `x`',
      '`f` returns an `option`, so no need to wrap the result'
    ],
    hintsFr: [
      'Si opt est `None`, retournez `None`',
      'Si opt est `Some x`, appliquez `f` à `x`',
      '`f` retourne une `option`, donc pas besoin d\'encapsuler le résultat'
    ]
  },
  {
    id: 'option-map',
    title: 'Option Map',
    titleFr: 'Map sur Option',
    description: 'Write a function `map` that applies a function to the value inside an `option` if it exists.',
    descriptionFr: 'Écrivez une fonction `map` qui applique une fonction à la valeur contenue dans une `option` si elle existe.',
    difficulty: 'easy',
    category: 'Options',
    categoryFr: 'Options',
    starterCode: `(* Map for option type *)
let map f opt =
  failwith "TODO"`,
    solution: `let map f opt =
  match opt with
  | None -> None
  | Some x -> Some (f x)`,
    tests: `(* Tests *)
let () =
  assert (map (fun x -> x * 2) (Some 5) = Some 10);
  assert (map (fun x -> x * 2) None = None);
  assert (map String.length (Some "hello") = Some 5);
  assert (map String.length None = None);
  print_endline "All tests passed!"`,
    hints: [
      'If opt is `None`, return `None`',
      'If opt is `Some x`, apply `f` to `x` and wrap the result',
      'Unlike `bind`, `map` wraps the result in `Some`'
    ],
    hintsFr: [
      'Si opt est `None`, retournez `None`',
      'Si opt est `Some x`, appliquez `f` à `x` et encapsulez le résultat',
      'Contrairement à `bind`, `map` encapsule le résultat dans `Some`'
    ]
  },
  {
    id: 'option-sequence',
    title: 'Option Sequence',
    titleFr: 'Séquence d\'Options',
    description: 'Write a function `sequence` that converts a list of options into an option of list. Returns `None` if any element is `None`.',
    descriptionFr: 'Écrivez une fonction `sequence` qui convertit une liste d\'options en une option de liste. Retourne `None` si un élément est `None`.',
    difficulty: 'medium',
    category: 'Options',
    categoryFr: 'Options',
    starterCode: `(* Convert list of options to option of list *)
let rec sequence opts =
  failwith "TODO"`,
    solution: `let rec sequence opts =
  match opts with
  | [] -> Some []
  | None :: _ -> None
  | Some x :: rest ->
    match sequence rest with
    | None -> None
    | Some xs -> Some (x :: xs)`,
    tests: `(* Tests *)
let () =
  assert (sequence [] = Some []);
  assert (sequence [Some 1; Some 2; Some 3] = Some [1; 2; 3]);
  assert (sequence [Some 1; None; Some 3] = None);
  assert (sequence [None] = None);
  print_endline "All tests passed!"`,
    hints: [
      'Empty list gives `Some []`',
      'If any element is `None`, return `None`',
      'Recursively process and combine results'
    ],
    hintsFr: [
      'Une liste vide donne `Some []`',
      'Si un élément est `None`, retournez `None`',
      'Traitez récursivement et combinez les résultats'
    ]
  },
  {
    id: 'quicksort',
    title: 'Quicksort',
    titleFr: 'Tri Rapide',
    description: 'Implement the quicksort algorithm for lists. Use `List.filter` or write your own partition function.',
    descriptionFr: 'Implémentez l\'algorithme de tri rapide pour les listes. Utilisez `List.filter` ou écrivez votre propre fonction de partition.',
    difficulty: 'hard',
    category: 'Sorting',
    categoryFr: 'Tri',
    starterCode: `(* Implement quicksort *)
let rec quicksort lst =
  failwith "TODO"`,
    solution: `let rec quicksort lst =
  match lst with
  | [] -> []
  | pivot :: rest ->
    let smaller = List.filter (fun x -> x < pivot) rest in
    let greater = List.filter (fun x -> x >= pivot) rest in
    quicksort smaller @ [pivot] @ quicksort greater`,
    tests: `(* Tests *)
let () =
  assert (quicksort [] = []);
  assert (quicksort [1] = [1]);
  assert (quicksort [3; 1; 2] = [1; 2; 3]);
  assert (quicksort [5; 2; 8; 1; 9; 3] = [1; 2; 3; 5; 8; 9]);
  assert (quicksort [1; 1; 1] = [1; 1; 1]);
  print_endline "All tests passed!"`,
    hints: [
      'Choose the first element as pivot',
      'Partition the rest into smaller and greater elements',
      'Recursively sort and concatenate'
    ],
    hintsFr: [
      'Choisissez le premier élément comme pivot',
      'Partitionnez le reste en éléments plus petits et plus grands',
      'Triez récursivement et concaténez'
    ]
  },
  {
    id: 'mergesort',
    title: 'Merge Sort',
    titleFr: 'Tri Fusion',
    description: 'Implement the merge sort algorithm. You will need to write a function to split a list and a function to merge two sorted lists.',
    descriptionFr: 'Implémentez l\'algorithme de tri fusion. Vous devrez écrire une fonction pour diviser une liste et une fonction pour fusionner deux listes triées.',
    difficulty: 'hard',
    category: 'Sorting',
    categoryFr: 'Tri',
    starterCode: `(* Split a list into two halves *)
let rec split lst =
  failwith "TODO"

(* Merge two sorted lists *)
let rec merge lst1 lst2 =
  failwith "TODO"

(* Merge sort *)
let rec mergesort lst =
  failwith "TODO"`,
    solution: `let rec split lst =
  match lst with
  | [] -> ([], [])
  | [x] -> ([x], [])
  | x :: y :: rest ->
    let (l1, l2) = split rest in
    (x :: l1, y :: l2)

let rec merge lst1 lst2 =
  match lst1, lst2 with
  | [], l | l, [] -> l
  | x :: xs, y :: ys ->
    if x <= y then x :: merge xs lst2
    else y :: merge lst1 ys

let rec mergesort lst =
  match lst with
  | [] | [_] -> lst
  | _ ->
    let (l1, l2) = split lst in
    merge (mergesort l1) (mergesort l2)`,
    tests: `(* Tests *)
let () =
  assert (mergesort [] = []);
  assert (mergesort [1] = [1]);
  assert (mergesort [2; 1] = [1; 2]);
  assert (mergesort [3; 1; 4; 1; 5; 9; 2; 6] = [1; 1; 2; 3; 4; 5; 6; 9]);
  print_endline "All tests passed!"`,
    hints: [
      'Split: alternate elements between two lists',
      'Merge: compare heads and take smaller',
      'Base case: lists of 0 or 1 element are sorted'
    ],
    hintsFr: [
      'Split : alternez les éléments entre deux listes',
      'Merge : comparez les têtes et prenez la plus petite',
      'Cas de base : les listes de 0 ou 1 élément sont triées'
    ]
  },
  // Binary Search Trees
  {
    id: 'bst-insert',
    title: 'BST Insert',
    titleFr: 'Insertion ABR',
    description: 'Write a function `insert` that inserts a value into a binary search tree while maintaining the BST property.',
    descriptionFr: 'Écrivez une fonction `insert` qui insère une valeur dans un arbre binaire de recherche en maintenant la propriété ABR.',
    difficulty: 'medium',
    category: 'Binary Search Trees',
    categoryFr: 'Arbres Binaires de Recherche',
    starterCode: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

(* Insert a value into a BST *)
let rec insert x tree =
  failwith "TODO"`,
    solution: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

let rec insert x tree =
  match tree with
  | Empty -> Node (x, Empty, Empty)
  | Node (v, left, right) ->
    if x < v then Node (v, insert x left, right)
    else if x > v then Node (v, left, insert x right)
    else tree (* x already exists *)`,
    tests: `(* Tests *)
let rec inorder = function
  | Empty -> []
  | Node (v, l, r) -> inorder l @ [v] @ inorder r

let () =
  let t = insert 5 Empty in
  let t = insert 3 t in
  let t = insert 7 t in
  let t = insert 1 t in
  assert (inorder t = [1; 3; 5; 7]);
  print_endline "All tests passed!"`,
    hints: [
      'Compare x with the current node value',
      'If x < v, recurse on the left subtree',
      'If x > v, recurse on the right subtree',
      'Handle the case where x equals v (duplicate)'
    ],
    hintsFr: [
      'Comparez x avec la valeur du nœud courant',
      'Si x < v, récursez sur le sous-arbre gauche',
      'Si x > v, récursez sur le sous-arbre droit',
      'Gérez le cas où x est égal à v (doublon)'
    ]
  },
  {
    id: 'bst-search',
    title: 'BST Search',
    titleFr: 'Recherche ABR',
    description: 'Write a function `mem` that checks if a value exists in a binary search tree.',
    descriptionFr: 'Écrivez une fonction `mem` qui vérifie si une valeur existe dans un arbre binaire de recherche.',
    difficulty: 'easy',
    category: 'Binary Search Trees',
    categoryFr: 'Arbres Binaires de Recherche',
    starterCode: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

(* Check if x exists in the BST *)
let rec mem x tree =
  failwith "TODO"`,
    solution: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

let rec mem x tree =
  match tree with
  | Empty -> false
  | Node (v, left, right) ->
    if x = v then true
    else if x < v then mem x left
    else mem x right`,
    tests: `(* Tests *)
let t = Node (5, Node (3, Node (1, Empty, Empty), Empty), Node (7, Empty, Empty))

let () =
  assert (mem 5 t = true);
  assert (mem 3 t = true);
  assert (mem 1 t = true);
  assert (mem 7 t = true);
  assert (mem 4 t = false);
  assert (mem 0 t = false);
  print_endline "All tests passed!"`,
    hints: [
      'Use the BST property to guide your search',
      'If x equals current value, found it!',
      'If x < v, search left; if x > v, search right'
    ],
    hintsFr: [
      'Utilisez la propriété ABR pour guider votre recherche',
      'Si x égale la valeur courante, trouvé !',
      'Si x < v, cherchez à gauche ; si x > v, cherchez à droite'
    ]
  },
  {
    id: 'bst-min',
    title: 'BST Minimum',
    titleFr: 'Minimum ABR',
    description: 'Write a function `find_min` that returns the minimum value in a non-empty BST.',
    descriptionFr: 'Écrivez une fonction `find_min` qui retourne la valeur minimale dans un ABR non vide.',
    difficulty: 'easy',
    category: 'Binary Search Trees',
    categoryFr: 'Arbres Binaires de Recherche',
    starterCode: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

(* Find the minimum value in a BST *)
let rec find_min tree =
  failwith "TODO"`,
    solution: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

let rec find_min tree =
  match tree with
  | Empty -> failwith "Empty tree"
  | Node (v, Empty, _) -> v
  | Node (_, left, _) -> find_min left`,
    tests: `(* Tests *)
let t = Node (5, Node (3, Node (1, Empty, Empty), Empty), Node (7, Empty, Node (9, Empty, Empty)))

let () =
  assert (find_min t = 1);
  assert (find_min (Node (42, Empty, Empty)) = 42);
  print_endline "All tests passed!"`,
    hints: [
      'In a BST, the minimum is always in the leftmost node',
      'Keep going left until you cannot anymore',
      'Handle the empty tree case'
    ],
    hintsFr: [
      'Dans un ABR, le minimum est toujours dans le nœud le plus à gauche',
      'Continuez à gauche jusqu\'à ce que vous ne puissiez plus',
      'Gérez le cas de l\'arbre vide'
    ]
  },
  {
    id: 'bst-delete',
    title: 'BST Delete',
    titleFr: 'Suppression ABR',
    description: 'Write a function `delete` that removes a value from a BST while maintaining the BST property.',
    descriptionFr: 'Écrivez une fonction `delete` qui supprime une valeur d\'un ABR en maintenant la propriété ABR.',
    difficulty: 'hard',
    category: 'Binary Search Trees',
    categoryFr: 'Arbres Binaires de Recherche',
    starterCode: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

(* Delete a value from a BST *)
let rec delete x tree =
  failwith "TODO"`,
    solution: `type 'a bst =
  | Empty
  | Node of 'a * 'a bst * 'a bst

let rec find_min = function
  | Empty -> failwith "Empty"
  | Node (v, Empty, _) -> v
  | Node (_, l, _) -> find_min l

let rec delete x tree =
  match tree with
  | Empty -> Empty
  | Node (v, left, right) ->
    if x < v then Node (v, delete x left, right)
    else if x > v then Node (v, left, delete x right)
    else (* x = v, delete this node *)
      match left, right with
      | Empty, Empty -> Empty
      | Empty, r -> r
      | l, Empty -> l
      | l, r ->
        let min_right = find_min r in
        Node (min_right, l, delete min_right r)`,
    tests: `(* Tests *)
let rec inorder = function
  | Empty -> []
  | Node (v, l, r) -> inorder l @ [v] @ inorder r

let t = Node (5, Node (3, Node (1, Empty, Empty), Node (4, Empty, Empty)), 
              Node (7, Node (6, Empty, Empty), Node (8, Empty, Empty)))

let () =
  assert (inorder (delete 1 t) = [3; 4; 5; 6; 7; 8]);
  assert (inorder (delete 5 t) = [1; 3; 4; 6; 7; 8]);
  assert (inorder (delete 3 t) = [1; 4; 5; 6; 7; 8]);
  print_endline "All tests passed!"`,
    hints: [
      'Three cases: leaf, one child, two children',
      'For two children, replace with in-order successor (min of right subtree)',
      'Delete the successor from the right subtree'
    ],
    hintsFr: [
      'Trois cas : feuille, un enfant, deux enfants',
      'Pour deux enfants, remplacez par le successeur in-order (min du sous-arbre droit)',
      'Supprimez le successeur du sous-arbre droit'
    ]
  },
  // Heaps
  {
    id: 'heap-insert',
    title: 'Min-Heap Insert',
    titleFr: 'Insertion Tas-Min',
    description: 'Implement a min-heap using an array. Write the `insert` function that adds an element and maintains the heap property.',
    descriptionFr: 'Implémentez un tas-min en utilisant un tableau. Écrivez la fonction `insert` qui ajoute un élément et maintient la propriété de tas.',
    difficulty: 'hard',
    category: 'Heaps',
    categoryFr: 'Tas',
    starterCode: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let create () = { data = [||]; size = 0 }

let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in
  arr.(i) <- arr.(j);
  arr.(j) <- tmp

(* Bubble up element at index i *)
let rec sift_up heap i =
  failwith "TODO"

(* Insert element into heap *)
let insert heap x =
  failwith "TODO"`,
    solution: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let create () = { data = [||]; size = 0 }

let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in
  arr.(i) <- arr.(j);
  arr.(j) <- tmp

let rec sift_up heap i =
  if i > 0 && heap.data.(parent i) > heap.data.(i) then begin
    swap heap.data (parent i) i;
    sift_up heap (parent i)
  end

let insert heap x =
  let new_size = heap.size + 1 in
  if new_size > Array.length heap.data then begin
    let new_cap = max 1 (2 * Array.length heap.data) in
    let new_arr = Array.make new_cap x in
    Array.blit heap.data 0 new_arr 0 heap.size;
    heap.data <- new_arr
  end;
  heap.data.(heap.size) <- x;
  heap.size <- new_size;
  sift_up heap (heap.size - 1)`,
    tests: `(* Tests *)
let get_min heap =
  if heap.size = 0 then failwith "Empty heap"
  else heap.data.(0)

let () =
  let h = create () in
  insert h 5;
  assert (get_min h = 5);
  insert h 3;
  assert (get_min h = 3);
  insert h 7;
  assert (get_min h = 3);
  insert h 1;
  assert (get_min h = 1);
  print_endline "All tests passed!"`,
    hints: [
      'Use `sift_up` to restore heap property after insertion',
      'Compare with parent and swap if smaller',
      'Remember to resize the array when full'
    ],
    hintsFr: [
      'Utilisez `sift_up` pour restaurer la propriété de tas après insertion',
      'Comparez avec le parent et échangez si plus petit',
      'N\'oubliez pas de redimensionner le tableau quand il est plein'
    ]
  },
  {
    id: 'heap-extract-min',
    title: 'Min-Heap Extract',
    titleFr: 'Extraction Tas-Min',
    description: 'Write a function `extract_min` that removes and returns the minimum element from an array-based min-heap.',
    descriptionFr: 'Écrivez une fonction `extract_min` qui supprime et retourne l\'élément minimum d\'un tas-min basé sur tableau.',
    difficulty: 'medium',
    category: 'Heaps',
    categoryFr: 'Tas',
    starterCode: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in
  arr.(i) <- arr.(j);
  arr.(j) <- tmp

(* Bubble down element at index i *)
let rec sift_down heap i =
  failwith "TODO"

(* Extract minimum: returns min_value *)
let extract_min heap =
  failwith "TODO"`,
    solution: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in
  arr.(i) <- arr.(j);
  arr.(j) <- tmp

let rec sift_down heap i =
  let smallest = ref i in
  let l = left i and r = right i in
  if l < heap.size && heap.data.(l) < heap.data.(!smallest) then
    smallest := l;
  if r < heap.size && heap.data.(r) < heap.data.(!smallest) then
    smallest := r;
  if !smallest <> i then begin
    swap heap.data i !smallest;
    sift_down heap !smallest
  end

let extract_min heap =
  if heap.size = 0 then failwith "Empty heap";
  let min_val = heap.data.(0) in
  heap.data.(0) <- heap.data.(heap.size - 1);
  heap.size <- heap.size - 1;
  sift_down heap 0;
  min_val`,
    tests: `(* Tests *)
let create () = { data = [||]; size = 0 }

let rec sift_up heap i =
  if i > 0 && heap.data.(parent i) > heap.data.(i) then begin
    swap heap.data (parent i) i;
    sift_up heap (parent i)
  end

let insert heap x =
  let new_size = heap.size + 1 in
  if new_size > Array.length heap.data then begin
    let new_cap = max 1 (2 * Array.length heap.data) in
    let new_arr = Array.make new_cap x in
    Array.blit heap.data 0 new_arr 0 heap.size;
    heap.data <- new_arr
  end;
  heap.data.(heap.size) <- x;
  heap.size <- new_size;
  sift_up heap (heap.size - 1)

let () =
  let h = create () in
  List.iter (insert h) [3; 1; 4; 1; 5];
  assert (extract_min h = 1);
  assert (extract_min h = 1);
  assert (extract_min h = 3);
  assert (extract_min h = 4);
  print_endline "All tests passed!"`,
    hints: [
      'The minimum is always at index 0',
      'Replace root with last element, then `sift_down`',
      'Compare with both children and swap with the smaller one'
    ],
    hintsFr: [
      'Le minimum est toujours à l\'index 0',
      'Remplacez la racine par le dernier élément, puis `sift_down`',
      'Comparez avec les deux enfants et échangez avec le plus petit'
    ]
  },
  {
    id: 'heapsort',
    title: 'Heapsort',
    titleFr: 'Tri par Tas',
    description: 'Implement heapsort using an array-based min-heap: build a heap from the list, then extract elements in order.',
    descriptionFr: 'Implémentez le tri par tas avec un tas-min basé sur tableau : construisez un tas à partir de la liste, puis extrayez les éléments dans l\'ordre.',
    difficulty: 'medium',
    category: 'Heaps',
    categoryFr: 'Tas',
    starterCode: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let create () = { data = [||]; size = 0 }
let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in arr.(i) <- arr.(j); arr.(j) <- tmp

let rec sift_up heap i =
  if i > 0 && heap.data.(parent i) > heap.data.(i) then begin
    swap heap.data (parent i) i; sift_up heap (parent i)
  end

let insert heap x =
  let new_size = heap.size + 1 in
  if new_size > Array.length heap.data then begin
    let new_cap = max 1 (2 * Array.length heap.data) in
    let new_arr = Array.make new_cap x in
    Array.blit heap.data 0 new_arr 0 heap.size;
    heap.data <- new_arr
  end;
  heap.data.(heap.size) <- x;
  heap.size <- new_size;
  sift_up heap (heap.size - 1)

let rec sift_down heap i =
  let smallest = ref i in
  let l = left i and r = right i in
  if l < heap.size && heap.data.(l) < heap.data.(!smallest) then smallest := l;
  if r < heap.size && heap.data.(r) < heap.data.(!smallest) then smallest := r;
  if !smallest <> i then begin
    swap heap.data i !smallest; sift_down heap !smallest
  end

let extract_min heap =
  if heap.size = 0 then failwith "Empty heap";
  let min_val = heap.data.(0) in
  heap.data.(0) <- heap.data.(heap.size - 1);
  heap.size <- heap.size - 1;
  sift_down heap 0;
  min_val

(* Sort a list using the heap *)
let heapsort lst =
  failwith "TODO"`,
    solution: `(* Array-based min-heap *)
type 'a heap = { mutable data: 'a array; mutable size: int }

let create () = { data = [||]; size = 0 }
let parent i = (i - 1) / 2
let left i = 2 * i + 1
let right i = 2 * i + 2

let swap arr i j =
  let tmp = arr.(i) in arr.(i) <- arr.(j); arr.(j) <- tmp

let rec sift_up heap i =
  if i > 0 && heap.data.(parent i) > heap.data.(i) then begin
    swap heap.data (parent i) i; sift_up heap (parent i)
  end

let insert heap x =
  let new_size = heap.size + 1 in
  if new_size > Array.length heap.data then begin
    let new_cap = max 1 (2 * Array.length heap.data) in
    let new_arr = Array.make new_cap x in
    Array.blit heap.data 0 new_arr 0 heap.size;
    heap.data <- new_arr
  end;
  heap.data.(heap.size) <- x;
  heap.size <- new_size;
  sift_up heap (heap.size - 1)

let rec sift_down heap i =
  let smallest = ref i in
  let l = left i and r = right i in
  if l < heap.size && heap.data.(l) < heap.data.(!smallest) then smallest := l;
  if r < heap.size && heap.data.(r) < heap.data.(!smallest) then smallest := r;
  if !smallest <> i then begin
    swap heap.data i !smallest; sift_down heap !smallest
  end

let extract_min heap =
  if heap.size = 0 then failwith "Empty heap";
  let min_val = heap.data.(0) in
  heap.data.(0) <- heap.data.(heap.size - 1);
  heap.size <- heap.size - 1;
  sift_down heap 0;
  min_val

let heapsort lst =
  let heap = create () in
  List.iter (insert heap) lst;
  let rec extract_all acc =
    if heap.size = 0 then List.rev acc
    else extract_all (extract_min heap :: acc)
  in
  extract_all []`,
    tests: `(* Tests *)
let () =
  assert (heapsort [] = []);
  assert (heapsort [1] = [1]);
  assert (heapsort [3; 1; 4; 1; 5; 9; 2; 6] = [1; 1; 2; 3; 4; 5; 6; 9]);
  assert (heapsort [5; 4; 3; 2; 1] = [1; 2; 3; 4; 5]);
  print_endline "All tests passed!"`,
    hints: [
      'First, insert all elements into an empty heap',
      'Then, repeatedly extract the minimum',
      'Use `List.iter` to insert all elements'
    ],
    hintsFr: [
      'D\'abord, insérez tous les éléments dans un tas vide',
      'Ensuite, extrayez le minimum de manière répétée',
      'Utilisez `List.iter` pour insérer tous les éléments'
    ]
  },
  // Hash Tables
  {
    id: 'hashtable-create',
    title: 'Hash Table Create & Add',
    titleFr: 'Création & Ajout Table de Hachage',
    description: 'Implement a simple hash table using an array of association lists. Write `create`, `hash`, and `add` functions.',
    descriptionFr: 'Implémentez une table de hachage simple utilisant un tableau de listes d\'associations. Écrivez les fonctions `create`, `hash` et `add`.',
    difficulty: 'medium',
    category: 'Hash Tables',
    categoryFr: 'Tables de Hachage',
    starterCode: `type ('k, 'v) hashtbl = {
  buckets: ('k * 'v) list array;
  size: int;
}

(* Create a hash table with n buckets *)
let create n =
  failwith "TODO"

(* Simple hash function for integers *)
let hash tbl key =
  failwith "TODO"

(* Add a key-value pair *)
let add tbl key value =
  failwith "TODO"`,
    solution: `type ('k, 'v) hashtbl = {
  buckets: ('k * 'v) list array;
  size: int;
}

let create n = {
  buckets = Array.make n [];
  size = n;
}

let hash tbl key =
  (Hashtbl.hash key) mod tbl.size

let add tbl key value =
  let i = hash tbl key in
  (* Remove old binding if exists, then add new *)
  let bucket = List.filter (fun (k, _) -> k <> key) tbl.buckets.(i) in
  tbl.buckets.(i) <- (key, value) :: bucket`,
    tests: `(* Tests *)
let find tbl key =
  let i = (Hashtbl.hash key) mod tbl.size in
  List.assoc key tbl.buckets.(i)

let () =
  let tbl = create 10 in
  add tbl "a" 1;
  add tbl "b" 2;
  add tbl "c" 3;
  assert (find tbl "a" = 1);
  assert (find tbl "b" = 2);
  assert (find tbl "c" = 3);
  add tbl "a" 10; (* update *)
  assert (find tbl "a" = 10);
  print_endline "All tests passed!"`,
    hints: [
      'Use Array.make to create the bucket array',
      'Use modulo to map hash values to bucket indices',
      'Remove existing binding before adding to handle updates'
    ],
    hintsFr: [
      'Utilisez Array.make pour créer le tableau de buckets',
      'Utilisez modulo pour mapper les valeurs de hachage aux indices',
      'Supprimez la liaison existante avant d\'ajouter pour gérer les mises à jour'
    ]
  },
  {
    id: 'hashtable-find',
    title: 'Hash Table Find & Remove',
    titleFr: 'Recherche & Suppression Table de Hachage',
    description: 'Implement `find` and `remove` functions for the hash table.',
    descriptionFr: 'Implémentez les fonctions `find` et `remove` pour la table de hachage.',
    difficulty: 'medium',
    category: 'Hash Tables',
    categoryFr: 'Tables de Hachage',
    starterCode: `type ('k, 'v) hashtbl = {
  buckets: ('k * 'v) list array;
  size: int;
}

let create n = { buckets = Array.make n []; size = n }
let hash tbl key = (Hashtbl.hash key) mod tbl.size
let add tbl key value =
  let i = hash tbl key in
  let bucket = List.filter (fun (k, _) -> k <> key) tbl.buckets.(i) in
  tbl.buckets.(i) <- (key, value) :: bucket

(* Find a value by key, returns option *)
let find tbl key =
  failwith "TODO"

(* Remove a key-value pair *)
let remove tbl key =
  failwith "TODO"`,
    solution: `type ('k, 'v) hashtbl = {
  buckets: ('k * 'v) list array;
  size: int;
}

let create n = { buckets = Array.make n []; size = n }
let hash tbl key = (Hashtbl.hash key) mod tbl.size
let add tbl key value =
  let i = hash tbl key in
  let bucket = List.filter (fun (k, _) -> k <> key) tbl.buckets.(i) in
  tbl.buckets.(i) <- (key, value) :: bucket

let find tbl key =
  let i = hash tbl key in
  List.assoc_opt key tbl.buckets.(i)

let remove tbl key =
  let i = hash tbl key in
  tbl.buckets.(i) <- List.filter (fun (k, _) -> k <> key) tbl.buckets.(i)`,
    tests: `(* Tests *)
let () =
  let tbl = create 10 in
  add tbl 1 "one";
  add tbl 2 "two";
  add tbl 3 "three";
  assert (find tbl 1 = Some "one");
  assert (find tbl 2 = Some "two");
  assert (find tbl 99 = None);
  remove tbl 2;
  assert (find tbl 2 = None);
  assert (find tbl 1 = Some "one");
  print_endline "All tests passed!"`,
    hints: [
      'Use `List.assoc_opt` to find in the bucket',
      'Use `List.filter` to remove from the bucket',
      'Remember to compute the correct bucket index first'
    ],
    hintsFr: [
      'Utilisez `List.assoc_opt` pour chercher dans le bucket',
      'Utilisez `List.filter` pour supprimer du bucket',
      'N\'oubliez pas de calculer d\'abord le bon indice de bucket'
    ]
  },
  // Graphs
  {
    id: 'graph-dfs',
    title: 'Graph DFS',
    titleFr: 'Parcours en Profondeur',
    description: 'Implement depth-first search (DFS) on a graph represented as an adjacency list.',
    descriptionFr: 'Implémentez le parcours en profondeur (DFS) sur un graphe représenté par une liste d\'adjacence.',
    difficulty: 'medium',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* Graph as adjacency list: node -> list of neighbors *)
type graph = (int * int list) list

(* Get neighbors of a node *)
let neighbors g node =
  try List.assoc node g with Not_found -> []

(* DFS from start node, returns list of visited nodes in order *)
let dfs g start =
  failwith "TODO"`,
    solution: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let dfs g start =
  let rec explore visited stack acc =
    match stack with
    | [] -> List.rev acc
    | node :: rest ->
      if List.mem node visited then
        explore visited rest acc
      else
        let neighs = neighbors g node in
        explore (node :: visited) (neighs @ rest) (node :: acc)
  in
  explore [] [start] []`,
    tests: `(* Tests *)
let g = [(1, [2; 3]); (2, [4]); (3, [4]); (4, [5]); (5, [])]

let () =
  let result = dfs g 1 in
  assert (List.hd result = 1);
  assert (List.mem 2 result);
  assert (List.mem 3 result);
  assert (List.mem 4 result);
  assert (List.mem 5 result);
  assert (List.length result = 5);
  print_endline "All tests passed!"`,
    hints: [
      'Use a stack (list) for nodes to visit',
      'Keep track of visited nodes to avoid cycles',
      'Add neighbors to the front of the stack for DFS behavior'
    ],
    hintsFr: [
      'Utilisez une pile (liste) pour les nœuds à visiter',
      'Gardez trace des nœuds visités pour éviter les cycles',
      'Ajoutez les voisins au début de la pile pour le comportement DFS'
    ]
  },
  {
    id: 'graph-bfs',
    title: 'Graph BFS',
    titleFr: 'Parcours en Largeur',
    description: 'Implement breadth-first search (BFS) on a graph. Return nodes in the order they are visited.',
    descriptionFr: 'Implémentez le parcours en largeur (BFS) sur un graphe. Retournez les nœuds dans l\'ordre de visite.',
    difficulty: 'medium',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

(* BFS from start node, returns list of visited nodes in order *)
let bfs g start =
  failwith "TODO"`,
    solution: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let bfs g start =
  let rec explore visited queue acc =
    match queue with
    | [] -> List.rev acc
    | node :: rest ->
      if List.mem node visited then
        explore visited rest acc
      else
        let neighs = neighbors g node in
        explore (node :: visited) (rest @ neighs) (node :: acc)
  in
  explore [] [start] []`,
    tests: `(* Tests *)
let g = [(1, [2; 3]); (2, [4; 5]); (3, [6]); (4, []); (5, []); (6, [])]

let () =
  let result = bfs g 1 in
  assert (List.hd result = 1);
  (* BFS visits level by level *)
  assert (List.length result = 6);
  (* Check that 2 and 3 come before 4, 5, 6 *)
  let idx x = let rec f i = function [] -> -1 | h::t -> if h=x then i else f (i+1) t in f 0 result in
  assert (idx 2 < idx 4 && idx 2 < idx 5);
  assert (idx 3 < idx 6);
  print_endline "All tests passed!"`,
    hints: [
      'Use a queue (add to end, take from front)',
      'The difference from DFS is where you add neighbors',
      'In OCaml, use @ to append to the end of the queue'
    ],
    hintsFr: [
      'Utilisez une file (ajoutez à la fin, prenez au début)',
      'La différence avec DFS est où vous ajoutez les voisins',
      'En OCaml, utilisez @ pour ajouter à la fin de la file'
    ]
  },
  {
    id: 'graph-has-path',
    title: 'Graph Has Path',
    titleFr: 'Existence d\'un Chemin',
    description: 'Write a function that checks if there is a path between two nodes in a directed graph.',
    descriptionFr: 'Écrivez une fonction qui vérifie s\'il existe un chemin entre deux nœuds dans un graphe orienté.',
    difficulty: 'easy',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

(* Check if there's a path from src to dst *)
let has_path g src dst =
  failwith "TODO"`,
    solution: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let has_path g src dst =
  let rec dfs visited node =
    if node = dst then true
    else if List.mem node visited then false
    else
      let visited = node :: visited in
      List.exists (dfs visited) (neighbors g node)
  in
  dfs [] src`,
    tests: `(* Tests *)
let g = [(1, [2; 3]); (2, [4]); (3, [5]); (4, [6]); (5, []); (6, [])]

let () =
  assert (has_path g 1 6 = true);
  assert (has_path g 1 5 = true);
  assert (has_path g 2 5 = false);
  assert (has_path g 3 6 = false);
  assert (has_path g 1 1 = true);
  print_endline "All tests passed!"`,
    hints: [
      'Use DFS or BFS to explore from the source',
      'Return true as soon as you reach the destination',
      'Track visited nodes to handle cycles'
    ],
    hintsFr: [
      'Utilisez DFS ou BFS pour explorer depuis la source',
      'Retournez true dès que vous atteignez la destination',
      'Suivez les nœuds visités pour gérer les cycles'
    ]
  },
  {
    id: 'graph-cycle',
    title: 'Detect Cycle',
    titleFr: 'Détection de Cycle',
    description: 'Write a function that detects if a directed graph contains a cycle.',
    descriptionFr: 'Écrivez une fonction qui détecte si un graphe orienté contient un cycle.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let nodes g = List.map fst g

(* Check if the graph has a cycle *)
let has_cycle g =
  failwith "TODO"`,
    solution: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let nodes g = List.map fst g

let has_cycle g =
  let rec dfs visiting visited node =
    if List.mem node visiting then true (* back edge = cycle *)
    else if List.mem node visited then false
    else
      let visiting = node :: visiting in
      if List.exists (dfs visiting visited) (neighbors g node) then true
      else false
  in
  let rec check_all visited = function
    | [] -> false
    | node :: rest ->
      if List.mem node visited then check_all visited rest
      else if dfs [] visited node then true
      else check_all (node :: visited) rest
  in
  check_all [] (nodes g)`,
    tests: `(* Tests *)
let acyclic = [(1, [2]); (2, [3]); (3, [])]
let cyclic = [(1, [2]); (2, [3]); (3, [1])]
let self_loop = [(1, [1])]
let complex = [(1, [2; 3]); (2, [4]); (3, [4]); (4, [5]); (5, [2])]

let () =
  assert (has_cycle acyclic = false);
  assert (has_cycle cyclic = true);
  assert (has_cycle self_loop = true);
  assert (has_cycle complex = true);
  print_endline "All tests passed!"`,
    hints: [
      'A cycle exists if we visit a node currently in the DFS stack',
      'Track two sets: visiting (current path) and visited (finished)',
      'Check all nodes as the graph might be disconnected'
    ],
    hintsFr: [
      'Un cycle existe si on visite un nœud actuellement dans la pile DFS',
      'Suivez deux ensembles : visiting (chemin actuel) et visited (terminé)',
      'Vérifiez tous les nœuds car le graphe peut être non connexe'
    ]
  },
  {
    id: 'graph-topological',
    title: 'Topological Sort',
    titleFr: 'Tri Topologique',
    description: 'Implement topological sort for a directed acyclic graph (DAG).',
    descriptionFr: 'Implémentez le tri topologique pour un graphe orienté acyclique (DAG).',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let nodes g = List.map fst g

(* Topological sort - returns nodes in topological order *)
let topo_sort g =
  failwith "TODO"`,
    solution: `type graph = (int * int list) list

let neighbors g node =
  try List.assoc node g with Not_found -> []

let nodes g = List.map fst g

let topo_sort g =
  let rec dfs visited order node =
    if List.mem node visited then (visited, order)
    else
      let visited = node :: visited in
      let (visited, order) =
        List.fold_left
          (fun (v, o) n -> dfs v o n)
          (visited, order)
          (neighbors g node)
      in
      (visited, node :: order)
  in
  let (_, order) =
    List.fold_left
      (fun (v, o) n -> dfs v o n)
      ([], [])
      (nodes g)
  in
  order`,
    tests: `(* Tests *)
(* DAG: 1 -> 2 -> 4
        1 -> 3 -> 4 -> 5 *)
let g = [(1, [2; 3]); (2, [4]); (3, [4]); (4, [5]); (5, [])]

let () =
  let result = topo_sort g in
  let idx x = 
    let rec f i = function [] -> -1 | h::t -> if h=x then i else f (i+1) t 
    in f 0 result 
  in
  (* In topological order, dependencies come before dependents *)
  assert (idx 1 < idx 2);
  assert (idx 1 < idx 3);
  assert (idx 2 < idx 4);
  assert (idx 3 < idx 4);
  assert (idx 4 < idx 5);
  print_endline "All tests passed!"`,
    hints: [
      'Use DFS and add nodes to result after exploring all neighbors',
      'The reverse post-order gives topological order',
      'Process all nodes in case of disconnected components'
    ],
    hintsFr: [
      'Utilisez DFS et ajoutez les nœuds au résultat après avoir exploré tous les voisins',
      'L\'ordre post inverse donne l\'ordre topologique',
      'Traitez tous les nœuds en cas de composantes non connexes'
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    titleFr: 'Recherche dichotomique',
    description: 'Implement binary search on a sorted integer array. Return the index of target, or -1 if it is absent. Aim for O(log n) time.',
    descriptionFr: 'Implémentez la recherche dichotomique dans un tableau d’entiers trié. Retournez l’indice de la cible, ou -1 si elle est absente. Visez une complexité O(log n).',
    difficulty: 'medium',
    category: 'Algorithms',
    categoryFr: 'Algorithmes',
    starterCode: `(* Search a sorted array in logarithmic time *)
let binary_search a target =
  failwith "TODO"`,
    solution: `let binary_search a target =
  let left = ref 0 and right = ref (Array.length a - 1) in
  let answer = ref (-1) in
  while !left <= !right && !answer = -1 do
    let mid = !left + (!right - !left) / 2 in
    if a.(mid) = target then answer := mid
    else if a.(mid) < target then left := mid + 1
    else right := mid - 1
  done;
  !answer`,
    tests: `let () =
  assert (binary_search [||] 3 = -1);
  assert (binary_search [|1; 3; 5; 7; 9|] 1 = 0);
  assert (binary_search [|1; 3; 5; 7; 9|] 7 = 3);
  assert (binary_search [|1; 3; 5; 7; 9|] 4 = -1);
  print_endline "All tests passed!"`,
    hints: ['Maintain a search interval [left, right].', 'Compare the middle value with the target and discard half the interval.', 'Be careful when the interval becomes empty and when updating the bounds.'],
    hintsFr: ['Maintenez un intervalle de recherche [gauche, droite].', 'Comparez la valeur du milieu à la cible et éliminez la moitié correspondante.', 'Gérez le cas où l’intervalle devient vide et la mise à jour des bornes.']
  },
  {
    id: 'floyd-warshall',
    title: 'Floyd–Warshall',
    titleFr: 'Floyd–Warshall',
    description: 'Given a weighted directed graph as an adjacency matrix (infinity means no edge), compute all-pairs shortest path distances. The diagonal is zero.',
    descriptionFr: 'À partir de la matrice d’adjacence pondérée d’un graphe orienté (infinity signifie absence d’arc), calculez les distances des plus courts chemins entre toutes les paires. La diagonale vaut zéro.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* Return a new matrix of all-pairs shortest distances *)
let floyd_warshall dist =
  failwith "TODO"`,
    solution: `let floyd_warshall dist =
  let n = Array.length dist in
  let d = Array.map Array.copy dist in
  for k = 0 to n - 1 do
    for i = 0 to n - 1 do
      for j = 0 to n - 1 do
        if d.(i).(k) <> max_int && d.(k).(j) <> max_int then
          d.(i).(j) <- min d.(i).(j) (d.(i).(k) + d.(k).(j))
      done
    done
  done;
  d`,
    tests: `let inf = max_int
let () =
  let d = [|[|0; 3; inf; 7|]; [|8; 0; 2; inf|]; [|5; inf; 0; 1|]; [|2; inf; inf; 0|]|] in
  let r = floyd_warshall d in
  assert (r.(0).(2) = 5);
  assert (r.(0).(3) = 6);
  assert (r.(3).(2) = 7);
  assert (d.(0).(2) = inf);
  print_endline "All tests passed!"`,
    hints: ['Use an intermediate vertex k and consider every pair (i, j).', 'At stage k, allow paths whose intermediate vertices come from the first k vertices.', 'Copy the input matrix so the function does not modify its argument; guard additions involving infinity.'],
    hintsFr: ['Faites intervenir un sommet intermédiaire k pour chaque paire (i, j).', 'À l’étape k, autorisez les chemins dont les sommets intermédiaires sont parmi les k premiers.', 'Copiez la matrice d’entrée et évitez les additions impliquant infinity.']
  },
  {
    id: 'dijkstra',
    title: 'Dijkstra Shortest Paths',
    titleFr: 'Plus courts chemins de Dijkstra',
    description: 'For a graph represented by adjacency lists (node, weight), compute distances from source. All weights must be non-negative; use max_int for unreachable nodes.',
    descriptionFr: 'Dans un graphe représenté par des listes de successeurs (sommet, poids), calculez les distances depuis source. Les poids sont positifs ou nuls ; utilisez max_int pour les sommets inaccessibles.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* Graph: (node, outgoing weighted edges) list *)
let dijkstra graph source =
  failwith "TODO"`,
    solution: `let dijkstra graph source =
  let n = List.length graph in
  let dist = Array.make n max_int and done_ = Array.make n false in
  dist.(source) <- 0;
  for _ = 0 to n - 1 do
    let u = ref (-1) in
    for v = 0 to n - 1 do
      if not done_.(v) && dist.(v) <> max_int && (!u = -1 || dist.(v) < dist.(!u)) then u := v
    done;
    if !u <> -1 then begin
      done_.(!u) <- true;
      let edges = try List.assoc !u graph with Not_found -> [] in
      List.iter (fun (v, w) ->
        if dist.(!u) <= max_int - w && dist.(!u) + w < dist.(v) then
          dist.(v) <- dist.(!u) + w
      ) edges
    end
  done;
  dist`,
    tests: `let () =
  let g = [0, [1, 4; 2, 1]; 1, [3, 1]; 2, [1, 2; 3, 5]; 3, []] in
  let d = dijkstra g 0 in
  assert (d = [|0; 3; 1; 4|]);
  let d2 = dijkstra [0, [1, 2]; 1, []; 2, []] 0 in
  assert (d2.(2) = max_int);
  print_endline "All tests passed!"`,
    hints: ['Repeatedly choose the not-yet-finalized reachable vertex with smallest tentative distance.', 'Relax each outgoing edge from that vertex.', 'A simple array implementation is enough here; a priority queue improves the complexity.'],
    hintsFr: ['Choisissez à chaque étape le sommet accessible non traité de plus petite distance provisoire.', 'Relâchez chacun de ses arcs sortants.', 'Une implémentation avec tableau suffit ici ; un tas améliore la complexité.']
  },
  {
    id: 'lcs-length',
    title: 'Longest Common Subsequence',
    titleFr: 'Plus longue sous-séquence commune',
    description: 'Compute the length of a longest common subsequence of two integer arrays. A subsequence preserves order but need not be contiguous.',
    descriptionFr: 'Calculez la longueur d’une plus longue sous-séquence commune de deux tableaux d’entiers. Une sous-séquence conserve l’ordre, sans être nécessairement contiguë.',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    categoryFr: 'Programmation dynamique',
    starterCode: `(* Length of a longest common subsequence *)
let lcs_length a b =
  failwith "TODO"`,
    solution: `let lcs_length a b =
  let n = Array.length a and m = Array.length b in
  let dp = Array.make_matrix (n + 1) (m + 1) 0 in
  for i = 1 to n do
    for j = 1 to m do
      if a.(i - 1) = b.(j - 1) then dp.(i).(j) <- dp.(i - 1).(j - 1) + 1
      else dp.(i).(j) <- max dp.(i - 1).(j) dp.(i).(j - 1)
    done
  done;
  dp.(n).(m)`,
    tests: `let () =
  assert (lcs_length [||] [|1; 2|] = 0);
  assert (lcs_length [|1; 2; 3; 4|] [|2; 4; 3|] = 2);
  assert (lcs_length [|1; 2; 3; 4; 5|] [|2; 3; 5|] = 3);
  assert (lcs_length [|1; 1; 1|] [|1; 1|] = 2);
  print_endline "All tests passed!"`,
    hints: ['Let dp.(i).(j) describe prefixes of lengths i and j.', 'If the last elements agree, extend the best solution for the shorter prefixes.', 'Otherwise, take the better result from dropping one last element on either side.'],
    hintsFr: ['Interprétez dp.(i).(j) pour les préfixes de longueurs i et j.', 'Si les derniers éléments sont égaux, prolongez la solution des préfixes plus courts.', 'Sinon, gardez le meilleur résultat en retirant un élément d’un des deux préfixes.']
  },
  {
    id: 'rabin-karp',
    title: 'Rabin–Karp Search',
    titleFr: 'Recherche de Rabin–Karp',
    description: 'Return all starting indices where pattern occurs in text. Use a rolling polynomial hash and verify matching hashes to handle collisions.',
    descriptionFr: 'Retournez tous les indices de début où pattern apparaît dans text. Utilisez un hachage polynomial glissant et vérifiez les égalités de hachage pour gérer les collisions.',
    difficulty: 'hard',
    category: 'Text Algorithms',
    categoryFr: 'Algorithmes sur les textes',
    starterCode: `(* Return every occurrence index of pattern in text *)
let rabin_karp text pattern =
  failwith "TODO"`,
    solution: `let rabin_karp text pattern =
  let n = String.length text and m = String.length pattern in
  if m = 0 then List.init (n + 1) (fun i -> i)
  else if m > n then []
  else
    let base = 257 and modulus = 1000000007 in
    let power = ref 1 and ph = ref 0 and th = ref 0 in
    for _ = 1 to m - 1 do power := (!power * base) mod modulus done;
    for i = 0 to m - 1 do
      ph := (!ph * base + Char.code pattern.[i]) mod modulus;
      th := (!th * base + Char.code text.[i]) mod modulus
    done;
    let rec scan i hash acc =
      if i > n - m then List.rev acc
      else
        let acc = if hash = !ph && String.sub text i m = pattern then i :: acc else acc in
        if i = n - m then List.rev acc
        else
          let next = (((hash - Char.code text.[i] * !power) mod modulus + modulus) * base + Char.code text.[i + m]) mod modulus in
          scan (i + 1) next acc
    in scan 0 !th []`,
    tests: `let () =
  assert (rabin_karp "abracadabra" "abra" = [0; 7]);
  assert (rabin_karp "aaaaa" "aa" = [0; 1; 2; 3]);
  assert (rabin_karp "abc" "long" = []);
  assert (rabin_karp "abc" "" = [0; 1; 2; 3]);
  print_endline "All tests passed!"`,
    hints: ['First compute the hash of the pattern and the first window.', 'When sliding by one character, remove the outgoing character and append the incoming one.', 'A hash match is only a candidate: compare the actual substring before recording it.'],
    hintsFr: ['Calculez d’abord le hachage du motif et de la première fenêtre.', 'En décalant la fenêtre, retirez le caractère sortant et ajoutez le caractère entrant.', 'Une égalité de hachage est une candidature : comparez les chaînes avant de retenir l’indice.']
  },
  {
    id: 'bipartite-matching',
    title: 'Maximum Bipartite Matching',
    titleFr: 'Couplage maximum dans un graphe biparti',
    description: 'The left side has n vertices numbered 0..n-1; adjacency.(u) lists their right-side neighbors, numbered 0..m-1. Return the maximum number of disjoint edges.',
    descriptionFr: 'La partie gauche contient n sommets numérotés de 0 à n-1 ; adjacency.(u) donne leurs voisins à droite, numérotés de 0 à m-1. Retournez la taille maximale d’un ensemble d’arêtes disjointes.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* Number of edges in a maximum matching *)
let max_matching adjacency right_size =
  failwith "TODO"`,
    solution: `let max_matching adjacency right_size =
  let matched_left = Array.make right_size (-1) in
  let rec augment u seen =
    let rec try_neighbors = function
      | [] -> false
      | v :: vs ->
        if seen.(v) then try_neighbors vs
        else begin
          seen.(v) <- true;
          if matched_left.(v) = -1 || augment matched_left.(v) seen then begin
            matched_left.(v) <- u; true
          end else try_neighbors vs
        end
    in try_neighbors adjacency.(u)
  in
  let count = ref 0 in
  Array.iteri (fun u _ -> if augment u (Array.make right_size false) then incr count) adjacency;
  !count`,
    tests: `let () =
  assert (max_matching [|[0; 1]; [0]|] 2 = 2);
  assert (max_matching [|[0]; [0]; [0]|] 1 = 1);
  assert (max_matching [|[]; [1]|] 2 = 1);
  assert (max_matching [||] 0 = 0);
  print_endline "All tests passed!"`,
    hints: ['Process left vertices one by one and search for an augmenting path.', 'If a right vertex is already matched, recursively try to move its current partner elsewhere.', 'Use a fresh visited array for each attempt to avoid revisiting right vertices.'],
    hintsFr: ['Traitez les sommets gauches un par un et cherchez un chemin augmentant.', 'Si un sommet droit est déjà apparié, essayez récursivement de déplacer son partenaire.', 'Utilisez un tableau visité neuf pour chaque tentative afin d’éviter les revisites.']
  },
  {
    id: 'knn',
    title: 'K-Nearest Neighbors',
    titleFr: 'K plus proches voisins',
    description: 'Each point is (coordinates, label). Classify a query by majority vote among the k closest points using squared Euclidean distance. Break ties by the smaller label.',
    descriptionFr: 'Chaque point est (coordonnées, étiquette). Classez une requête par vote majoritaire parmi les k points les plus proches, avec la distance euclidienne au carré. En cas d’égalité, choisissez la plus petite étiquette.',
    difficulty: 'medium',
    category: 'Artificial Intelligence',
    categoryFr: 'Intelligence artificielle',
    starterCode: `(* points: (coordinate array * label) array *)
let knn points k query =
  failwith "TODO"`,
    solution: `let knn points k query =
  if k <= 0 || k > Array.length points then invalid_arg "k";
  let distance coords =
    if Array.length coords <> Array.length query then invalid_arg "dimension";
    let sum = ref 0. in
    for i = 0 to Array.length query - 1 do
      let d = coords.(i) -. query.(i) in sum := !sum +. d *. d
    done; !sum
  in
  let ordered = Array.to_list points
    |> List.map (fun (coords, label) -> (distance coords, label))
    |> List.sort (fun (d1, l1) (d2, l2) -> let c = compare d1 d2 in if c = 0 then compare l1 l2 else c)
  in
  let counts = Hashtbl.create k in
  List.iter (fun (_, label) -> Hashtbl.replace counts label (1 + (try Hashtbl.find counts label with Not_found -> 0))) (List.filteri (fun i _ -> i < k) ordered);
  Hashtbl.fold (fun label count best -> match best with None -> Some (label, count) | Some (b, c) -> if count > c || (count = c && label < b) then Some (label, count) else best) counts None
  |> function Some (label, _) -> label | None -> invalid_arg "empty"`,
    tests: `let points = [|([|0.; 0.|], 0); ([|1.; 0.|], 1); ([|0.; 1.|], 1); ([|5.; 5.|], 0)|]
let () =
  assert (knn points 1 [|0.1; 0.|] = 0);
  assert (knn points 3 [|0.5; 0.5|] = 1);
  assert (knn [|([|0.|], 4); ([|2.|], 2)|] 2 [|1.|] = 2);
  print_endline "All tests passed!"`,
    hints: ['Compute squared distances; the square root does not change the order.', 'Sort candidates by distance and keep the first k.', 'Count labels among those neighbors, then apply the specified tie-break.'],
    hintsFr: ['Calculez les distances au carré ; la racine ne change pas l’ordre.', 'Triez les points par distance et gardez les k premiers.', 'Comptez les étiquettes puis appliquez la règle de départage.']
  },
  {
    id: 'fast-power',
    title: 'Fast Exponentiation',
    titleFr: 'Exponentiation rapide',
    description: 'Implement integer exponentiation in O(log n) multiplications. Assume exponent n is non-negative.',
    descriptionFr: 'Implémentez l’exponentiation entière en O(log n) multiplications. On suppose l’exposant n positif ou nul.',
    difficulty: 'easy',
    category: 'Algorithms',
    categoryFr: 'Algorithmes',
    starterCode: `(* Compute x to the power n in logarithmic time *)
let fast_power x n =
  failwith "TODO"`,
    solution: `let fast_power x n =
  if n < 0 then invalid_arg "negative exponent";
  let rec loop acc base exp =
    if exp = 0 then acc
    else if exp mod 2 = 0 then loop acc (base * base) (exp / 2)
    else loop (acc * base) (base * base) (exp / 2)
  in loop 1 x n`,
    tests: `let () =
  assert (fast_power 7 0 = 1);
  assert (fast_power 2 10 = 1024);
  assert (fast_power (-3) 3 = -27);
  assert (fast_power 5 1 = 5);
  print_endline "All tests passed!"`,
    hints: ['Separate the cases where the exponent is even and odd.', 'When it is even, square the base and halve the exponent.', 'When it is odd, multiply the accumulator by the base, then continue with the squared base.'],
    hintsFr: ['Distinguez les cas où l’exposant est pair ou impair.', 'S’il est pair, élevez la base au carré et divisez l’exposant par deux.', 'S’il est impair, multipliez l’accumulateur par la base, puis continuez avec la base au carré.']
  },
  {
    id: 'extended-euclid',
    title: 'Extended Euclidean Algorithm',
    titleFr: 'Algorithme d’Euclide étendu',
    description: 'Return (g, x, y) such that g = gcd(a,b) and ax + by = g. The gcd must be non-negative.',
    descriptionFr: 'Retournez (g, x, y) tels que g = pgcd(a,b) et ax + by = g. Le pgcd doit être positif ou nul.',
    difficulty: 'medium',
    category: 'Algorithms',
    categoryFr: 'Algorithmes',
    starterCode: `(* Return gcd and Bezout coefficients *)
let extended_gcd a b =
  failwith "TODO"`,
    solution: `let extended_gcd a b =
  let rec aux a b =
    if b = 0 then (abs a, if a < 0 then -1 else 1, 0)
    else
      let g, x1, y1 = aux b (a mod b) in
      (g, y1, x1 - (a / b) * y1)
  in aux a b`,
    tests: `let check a b =
  let g, x, y = extended_gcd a b in
  assert (g >= 0 && a * x + b * y = g)
let () =
  check 30 18; check 17 5; check (-21) 14; check 0 0;
  assert (let g, _, _ = extended_gcd 30 18 in g = 6);
  print_endline "All tests passed!"`,
    hints: ['Use Euclidean division: gcd(a,b) = gcd(b, a mod b).', 'If (x1,y1) are coefficients for (b, a mod b), rewrite the remainder as a - (a / b) * b.', 'Handle signs in the base case so the returned gcd is non-negative.'],
    hintsFr: ['Utilisez l’algorithme d’Euclide : pgcd(a,b) = pgcd(b, a mod b).', 'Si (x1,y1) convient à (b, a mod b), réécrivez le reste comme a - (a / b) * b.', 'Gérez les signes au cas de base pour obtenir un pgcd positif ou nul.']
  },
  {
    id: 'kruskal',
    title: 'Kruskal Minimum Spanning Tree',
    titleFr: 'Arbre couvrant minimum de Kruskal',
    description: 'Edges are (weight, u, v) in an undirected graph with vertices 0..n-1. Return the total weight of a minimum spanning tree; assume the graph is connected.',
    descriptionFr: 'Les arêtes sont des triplets (poids, u, v) d’un graphe non orienté de sommets 0..n-1. Retournez le poids total d’un arbre couvrant minimum ; le graphe est supposé connexe.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* edges: (weight, vertex, vertex) list *)
let kruskal n edges =
  failwith "TODO"`,
    solution: `let kruskal n edges =
  let parent = Array.init n (fun i -> i) in
  let rank = Array.make n 0 in
  let rec find x =
    if parent.(x) <> x then parent.(x) <- find parent.(x);
    parent.(x)
  in
  let union a b =
    let ra = find a and rb = find b in
    if ra = rb then false
    else begin
      if rank.(ra) < rank.(rb) then parent.(ra) <- rb
      else if rank.(ra) > rank.(rb) then parent.(rb) <- ra
      else (parent.(rb) <- ra; rank.(ra) <- rank.(ra) + 1);
      true
    end
  in
  let sorted = List.sort (fun (w1, _, _) (w2, _, _) -> compare w1 w2) edges in
  let total = ref 0 and used = ref 0 in
  List.iter (fun (w, u, v) -> if union u v then (total := !total + w; incr used)) sorted;
  if n > 0 && !used <> n - 1 then invalid_arg "disconnected graph";
  !total`,
    tests: `let () =
  assert (kruskal 4 [1,0,1; 4,0,2; 2,1,2; 5,1,3; 3,2,3] = 6);
  assert (kruskal 1 [] = 0);
  assert (kruskal 3 [7,0,1; 2,1,2; 9,0,2] = 9);
  print_endline "All tests passed!"`,
    hints: ['Sort edges by increasing weight.', 'Maintain connected components with a union-find structure.', 'Accept an edge exactly when its endpoints are in different components; stop after n-1 accepted edges.'],
    hintsFr: ['Triez les arêtes par poids croissant.', 'Maintenez les composantes connexes avec une structure union-find.', 'Acceptez une arête si ses extrémités sont dans deux composantes différentes ; arrêtez après n-1 arêtes.']
  },
  {
    id: 'kosaraju',
    title: 'Kosaraju Strongly Connected Components',
    titleFr: 'Composantes fortement connexes de Kosaraju',
    description: 'Given a directed graph as (vertex, neighbors) pairs with vertices numbered 0..n-1, return the number of strongly connected components.',
    descriptionFr: 'À partir d’un graphe orienté donné par des couples (sommet, voisins), de sommets numérotés de 0 à n-1, retournez le nombre de composantes fortement connexes.',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* graph: (vertex, outgoing neighbors) list *)
let kosaraju_count n graph =
  failwith "TODO"`,
    solution: `let kosaraju_count n graph =
  let adj = Array.make n [] and rev = Array.make n [] in
  List.iter (fun (u, vs) -> List.iter (fun v -> adj.(u) <- v :: adj.(u); rev.(v) <- u :: rev.(v)) vs) graph;
  let seen = Array.make n false and order = ref [] in
  let rec first u =
    if not seen.(u) then begin
      seen.(u) <- true;
      List.iter first adj.(u);
      order := u :: !order
    end
  in
  for u = 0 to n - 1 do first u done;
  Array.fill seen 0 n false;
  let rec second u =
    if not seen.(u) then (seen.(u) <- true; List.iter second rev.(u))
  in
  let count = ref 0 in
  List.iter (fun u -> if not seen.(u) then (incr count; second u)) !order;
  !count`,
    tests: `let () =
  assert (kosaraju_count 5 [0,[1]; 1,[2]; 2,[0;3]; 3,[4]; 4,[3]] = 2);
  assert (kosaraju_count 4 [0,[1]; 1,[]; 2,[3]; 3,[]] = 4);
  assert (kosaraju_count 3 [] = 3);
  print_endline "All tests passed!"`,
    hints: ['Run a DFS on the original graph and record vertices by finishing time.', 'Reverse every edge, then process vertices in decreasing finishing time.', 'Each DFS tree in the second pass is one strongly connected component.'],
    hintsFr: ['Parcourez le graphe en profondeur et mémorisez les sommets en ordre de fin.', 'Inversez les arcs, puis traitez les sommets par ordre de fin décroissant.', 'Chaque arbre DFS du second parcours forme une composante fortement connexe.']
  },
  {
    id: 'boyer-moore-bad-character',
    title: 'Boyer–Moore (Bad Character Rule)',
    titleFr: 'Boyer–Moore (règle du mauvais caractère)',
    description: 'Return the first occurrence of pattern in text, or -1. Compare characters from right to left and use the bad-character shift rule.',
    descriptionFr: 'Retournez la première occurrence de pattern dans text, ou -1. Comparez les caractères de droite à gauche et utilisez la règle de décalage du mauvais caractère.',
    difficulty: 'hard',
    category: 'Text Algorithms',
    categoryFr: 'Algorithmes sur les textes',
    starterCode: `(* First occurrence index, or -1 *)
let boyer_moore text pattern =
  failwith "TODO"`,
    solution: `let boyer_moore text pattern =
  let n = String.length text and m = String.length pattern in
  if m = 0 then 0
  else if m > n then -1
  else
    let last = Hashtbl.create m in
    for j = 0 to m - 1 do Hashtbl.replace last pattern.[j] j done;
    let rec search start =
      if start > n - m then -1
      else
        let j = ref (m - 1) in
        while !j >= 0 && pattern.[!j] = text.[start + !j] do decr j done;
        if !j < 0 then start
        else
          let c = text.[start + !j] in
          let previous = try Hashtbl.find last c with Not_found -> -1 in
          search (start + max 1 (!j - previous))
    in search 0`,
    tests: `let () =
  assert (boyer_moore "abracadabra" "cada" = 4);
  assert (boyer_moore "aaaaab" "aaab" = 2);
  assert (boyer_moore "abcdef" "xyz" = -1);
  assert (boyer_moore "abc" "" = 0);
  print_endline "All tests passed!"`,
    hints: ['Precompute the rightmost position of each character in the pattern.', 'At each alignment, compare from the pattern’s last character toward the first.', 'On mismatch at j, shift so the mismatching text character aligns with its last occurrence in the pattern; never shift by less than one.'],
    hintsFr: ['Pré-calculer la dernière position de chaque caractère du motif.', 'À chaque alignement, comparez de droite à gauche.', 'En cas d’échec en j, alignez le caractère du texte sur sa dernière occurrence dans le motif ; décalez toujours d’au moins un.']
  },
  {
    id: 'a-star',
    title: 'A* Shortest Path',
    titleFr: 'Plus court chemin par A*',
    description: 'Use A* on a graph with non-negative edge weights. graph.(u) contains (v, cost); heuristic.(u) estimates the remaining distance. Return the path from start to goal, or [].',
    descriptionFr: 'Appliquez A* à un graphe dont les poids sont positifs ou nuls. graph.(u) contient (v, coût) ; heuristic.(u) estime la distance restante. Retournez le chemin de start à goal, ou [].',
    difficulty: 'hard',
    category: 'Graphs',
    categoryFr: 'Graphes',
    starterCode: `(* graph: adjacency arrays of (neighbor, cost) *)
let a_star graph heuristic start goal =
  failwith "TODO"`,
    solution: `let a_star graph heuristic start goal =
  let n = Array.length graph in
  let g = Array.make n max_int and parent = Array.make n (-1) and closed = Array.make n false in
  g.(start) <- 0;
  let rec loop () =
    let current = ref (-1) in
    for v = 0 to n - 1 do
      if not closed.(v) && g.(v) <> max_int && (!current = -1 || g.(v) + heuristic.(v) < g.(!current) + heuristic.(!current)) then current := v
    done;
    if !current = -1 then []
    else if !current = goal then begin
      let rec build v acc = if v = -1 then acc else build parent.(v) (v :: acc) in
      build goal []
    end else begin
      closed.(!current) <- true;
      Array.iter (fun (v, w) ->
        if not closed.(v) && g.(!current) <= max_int - w && g.(!current) + w < g.(v) then begin
          g.(v) <- g.(!current) + w; parent.(v) <- !current
        end
      ) graph.(!current);
      loop ()
    end
  in loop ()`,
    tests: `let () =
  let g = [|[|1,1; 2,4|]; [|2,2; 3,5|]; [|3,1|]; [||]|] in
  assert (a_star g [|3;2;1;0|] 0 3 = [0;1;2;3]);
  assert (a_star g [|0;0;0;0|] 3 0 = []);
  assert (a_star g [|0;0;0;0|] 2 2 = [2]);
  print_endline "All tests passed!"`,
    hints: ['Keep the best known cost g(v) from start and choose next the open vertex minimizing g(v) + heuristic(v).', 'When a cheaper route to a neighbor is found, update its cost and predecessor.', 'Reconstruct the route by following predecessors from goal. For optimality, the heuristic should be admissible.'],
    hintsFr: ['Mémorisez le meilleur coût g(v) depuis le départ et choisissez le sommet ouvert minimisant g(v) + heuristic(v).', 'Lorsqu’un chemin moins coûteux vers un voisin est trouvé, mettez à jour son coût et son prédécesseur.', 'Reconstruisez le chemin en remontant les prédécesseurs depuis l’arrivée. Pour garantir l’optimalité, l’heuristique doit être admissible.']
  },
  {
    id: 'huffman',
    title: 'Huffman Coding Tree',
    titleFr: 'Arbre de codage de Huffman',
    description: 'Build a Huffman tree from (symbol, frequency) pairs. Repeatedly combine the two least frequent trees. Use the provided tree type; left and right correspond to bits 0 and 1.',
    descriptionFr: 'Construisez un arbre de Huffman à partir de couples (symbole, fréquence). Fusionnez à répétition les deux arbres de plus faible fréquence. Les branches gauche et droite correspondent aux bits 0 et 1.',
    difficulty: 'hard',
    category: 'Compression',
    categoryFr: 'Compression',
    starterCode: `type huffman = Leaf of char | Node of huffman * huffman

(* Build a coding tree from symbol frequencies *)
let huffman frequencies =
  failwith "TODO"`,
    solution: `type huffman = Leaf of char | Node of huffman * huffman

let huffman frequencies =
  let rec insert item = function
    | [] -> [item]
    | (w, _) :: rest as all -> if fst item <= w then item :: all else (List.hd all) :: insert item rest
  in
  let initial = List.fold_left (fun acc (c, w) -> insert (w, Leaf c) acc) [] frequencies in
  let rec build = function
    | [] -> invalid_arg "empty frequencies"
    | [(_, tree)] -> tree
    | (w1, t1) :: (w2, t2) :: rest -> build (insert (w1 + w2, Node (t1, t2)) rest)
  in build initial`,
    tests: `let rec weight = function
  | Leaf _ -> 1
  | Node (l, r) -> weight l + weight r
let rec cost depth = function
  | Leaf _ -> depth
  | Node (l, r) -> cost (depth + 1) l + cost (depth + 1) r
let () =
  let t = huffman ['a', 5; 'b', 2; 'c', 1; 'd', 1] in
  assert (weight t = 4);
  assert (cost 0 t = 9);
  let one = huffman ['x', 7] in
  assert (weight one = 1);
  print_endline "All tests passed!"`,
    hints: ['Keep a collection of trees ordered by their total frequency.', 'Remove the two smallest, create a node with them as children, and insert that node with summed frequency.', 'Continue until one tree remains.'],
    hintsFr: ['Maintenez une collection d’arbres triée selon leur fréquence totale.', 'Retirez les deux plus petits, créez un nœud qui les regroupe et réinsérez-le avec la somme de leurs fréquences.', 'Continuez jusqu’à ce qu’il ne reste qu’un arbre.']
  },
  {
    id: 'kmeans',
    title: 'K-Means Clustering',
    titleFr: 'Algorithme des k-moyennes',
    description: 'Given 1D data and initial centroids, perform a fixed number of k-means iterations. Return the final centroids. Break equal-distance ties toward the smaller centroid index.',
    descriptionFr: 'À partir de données réelles en dimension 1 et de centroïdes initiaux, effectuez un nombre fixé d’itérations de k-moyennes. Retournez les centroïdes finaux. En cas d’égalité des distances, choisissez l’indice le plus petit.',
    difficulty: 'medium',
    category: 'Artificial Intelligence',
    categoryFr: 'Intelligence artificielle',
    starterCode: `(* Return centroids after the requested number of iterations *)
let kmeans data centroids iterations =
  failwith "TODO"`,
    solution: `let kmeans data centroids iterations =
  if Array.length centroids = 0 || iterations < 0 then invalid_arg "parameters";
  let centers = Array.copy centroids in
  for _ = 1 to iterations do
    let sums = Array.make (Array.length centers) 0. and counts = Array.make (Array.length centers) 0 in
    Array.iter (fun x ->
      let best = ref 0 in
      for j = 1 to Array.length centers - 1 do
        if abs_float (x -. centers.(j)) < abs_float (x -. centers.(!best)) then best := j
      done;
      sums.(!best) <- sums.(!best) +. x; counts.(!best) <- counts.(!best) + 1
    ) data;
    for j = 0 to Array.length centers - 1 do
      if counts.(j) > 0 then centers.(j) <- sums.(j) /. float_of_int counts.(j)
    done
  done;
  centers`,
    tests: `let close a b = abs_float (a -. b) < 1e-9
let () =
  let r = kmeans [|0.; 1.; 9.; 10.|] [|0.; 10.|] 1 in
  assert (close r.(0) 0.5 && close r.(1) 9.5);
  let unchanged = kmeans [|1.; 3.|] [|0.; 4.|] 0 in
  assert (close unchanged.(0) 0. && close unchanged.(1) 4.);
  let empty_cluster = kmeans [|2.; 4.|] [|0.; 100.|] 1 in
  assert (close empty_cluster.(1) 100.);
  print_endline "All tests passed!"`,
    hints: ['For each datum, assign it to the nearest current centroid.', 'Accumulate a sum and a count for each cluster.', 'Replace each nonempty cluster’s centroid with its mean; decide how to handle an empty cluster and keep it unchanged here.'],
    hintsFr: ['Affectez chaque donnée au centroïde actuel le plus proche.', 'Calculez une somme et un effectif par groupe.', 'Remplacez le centroïde de chaque groupe non vide par sa moyenne ; ici, un groupe vide conserve son centroïde.']
  },
  {
    id: 'union-find', title: 'Union-Find', titleFr: 'Union-Find (compression et rang)',
    description: 'Implement disjoint sets with path compression and union by rank. union returns false if both elements already belong to the same set.',
    descriptionFr: 'Implémentez une structure d’ensembles disjoints avec compression de chemin et union par rang. union retourne false si les éléments sont déjà dans le même ensemble.',
    difficulty: 'hard', category: 'Data Structures', categoryFr: 'Structures de données',
    starterCode: `type union_find = { parent : int array; rank : int array }
let create n = failwith "À implémenter"
let rec find uf x = failwith "À implémenter"
let union uf x y = failwith "À implémenter"`,
    solution: `type union_find = { parent : int array; rank : int array }
let create n = { parent = Array.init n (fun i -> i); rank = Array.make n 0 }
let rec find uf x = if uf.parent.(x) = x then x else (uf.parent.(x) <- find uf uf.parent.(x); uf.parent.(x))
let union uf x y =
  let a = find uf x and b = find uf y in
  if a = b then false else begin
    if uf.rank.(a) < uf.rank.(b) then uf.parent.(a) <- b
    else if uf.rank.(a) > uf.rank.(b) then uf.parent.(b) <- a
    else (uf.parent.(b) <- a; uf.rank.(a) <- uf.rank.(a) + 1); true
  end
(* O(α(n)) amorti par opération ; espace O(n). *)`,
    tests: `let () = let u=create 5 in assert (find u 2=2); assert (union u 0 1); assert (union u 1 2); assert (find u 0=find u 2); assert (not (union u 0 2)); assert (find u 3<>find u 0); print_endline "All tests passed!"`,
    hints: ['Chaque élément commence comme racine.', 'find remonte à la racine puis compresse le chemin.', 'union compare les rangs des racines.'],
    hintsFr: ['Chaque élément commence comme racine.', 'find remonte à la racine puis compresse le chemin.', 'union compare les rangs des racines.']
  },
  {
    id: 'two-stack-queue', title: 'Queue with Two Stacks', titleFr: 'File à deux piles',
    description: 'Implement a FIFO queue using two lists as stacks. dequeue returns None when empty.',
    descriptionFr: 'Implémentez une file FIFO avec deux listes utilisées comme piles. dequeue renvoie None si la file est vide.',
    difficulty: 'medium', category: 'Data Structures', categoryFr: 'Structures de données',
    starterCode: `type 'a queue = { mutable input : 'a list; mutable output : 'a list }
let create () = failwith "À implémenter"
let enqueue q x = failwith "À implémenter"
let dequeue q = failwith "À implémenter"`,
    solution: `type 'a queue = { mutable input : 'a list; mutable output : 'a list }
let create () = { input=[]; output=[] }
let enqueue q x = q.input <- x :: q.input
let dequeue q =
  if q.output=[] then (q.output <- List.rev q.input; q.input <- []);
  match q.output with [] -> None | x::xs -> q.output <- xs; Some x
(* enqueue O(1), dequeue O(1) amorti ; espace O(n). *)`,
    tests: `let () = let q=create () in assert (dequeue q=None); enqueue q 1; enqueue q 2; assert (dequeue q=Some 1); enqueue q 3; assert (dequeue q=Some 2); assert (dequeue q=Some 3); assert (dequeue q=None); print_endline "All tests passed!"`,
    hints: ['Ajoutez les nouveaux éléments dans input.', 'Renversez input vers output seulement lorsque output est vide.', 'Le sommet de output est le plus ancien élément restant.'],
    hintsFr: ['Ajoutez les nouveaux éléments dans input.', 'Renversez input vers output seulement lorsque output est vide.', 'Le sommet de output est le plus ancien élément restant.']
  },
  {
    id: 'fold-right', title: 'Fold Right', titleFr: 'Pliage à droite (fold_right)',
    description: 'Implement fold_right f [x1; ...; xn] acc = f x1 (f x2 (... (f xn acc))). Compare its recursion and stack use with fold_left.',
    descriptionFr: 'Implémentez fold_right f [x1; ...; xn] acc = f x1 (f x2 (... (f xn acc))). Comparez sa récursivité et sa pile avec fold_left.',
    difficulty: 'medium', category: 'Lists', categoryFr: 'Listes',
    starterCode: `let rec fold_right f lst acc = failwith "À implémenter"`,
    solution: `let rec fold_right f lst acc = match lst with [] -> acc | x::xs -> f x (fold_right f xs acc)
(* Temps O(n), pile O(n) : cette définition n’est pas récursive terminale. *)`,
    tests: `let () = assert (fold_right ( - ) [1;2;3] 0=2); assert (fold_right ( :: ) [1;2;3] []=[1;2;3]); assert (fold_right (+) [] 42=42); print_endline "All tests passed!"`,
    hints: ['La liste vide renvoie acc.', 'Traitez récursivement la queue puis combinez avec la tête.', 'La soustraction met en évidence l’ordre de combinaison.'],
    hintsFr: ['La liste vide renvoie acc.', 'Traitez récursivement la queue puis combinez avec la tête.', 'La soustraction met en évidence l’ordre de combinaison.']
  },
  {
    id: 'avl-insert', title: 'AVL Insertion', titleFr: 'Insertion dans un arbre AVL',
    description: 'Insert an integer into an AVL tree while preserving BST ordering and balance. Implement the four single/double rotation cases.',
    descriptionFr: 'Insérez un entier dans un AVL en préservant l’ordre d’ABR et l’équilibre. Implémentez les quatre cas de rotation simple ou double.',
    difficulty: 'hard', category: 'Trees', categoryFr: 'Arbres',
    starterCode: `type avl = E | N of avl * int * avl
let insert x tree = failwith "À implémenter"
let height tree = failwith "À implémenter"`,
    solution: `type avl = E | N of avl * int * avl
let rec height = function E -> 0 | N(l,_,r) -> 1 + max (height l) (height r)
let n l x r = N(l,x,r)
let rebalance l x r =
  let hl=height l and hr=height r in
  if hl-hr > 1 then match l with
  | E -> n l x r
  | N(ll,y,lr) -> if height ll >= height lr then n ll y (n lr x r) else (match lr with E -> n l x r | N(a,z,b) -> n (n ll y a) z (n b x r))
  else if hr-hl > 1 then match r with
  | E -> n l x r
  | N(rl,y,rr) -> if height rr >= height rl then n (n l x rl) y rr else (match rl with E -> n l x r | N(a,z,b) -> n (n l x a) z (n b y rr))
  else n l x r
let rec insert x = function E -> N(E,x,E) | N(l,y,r) when x<y -> rebalance (insert x l) y r | N(l,y,r) when x>y -> rebalance l y (insert x r) | t -> t
(* O(log n) temps et pile pour un AVL équilibré. *)`,
    tests: `let rec balanced = function E -> true | N(l,_,r) -> abs (height l-height r)<=1 && balanced l && balanced r
let () = let t=List.fold_left (fun t x -> insert x t) E [1;2;3;4;5;6;7;8;9] in assert (balanced t); assert (height (insert 4 (insert 4 E))=1); assert (height E=0); print_endline "All tests passed!"`,
    hints: ['Après l’insertion, comparez les hauteurs des deux sous-arbres.', 'Distinguez gauche-gauche, droite-droite, gauche-droite et droite-gauche.', 'Les rotations doubles combinent une rotation du fils et une rotation du nœud.'],
    hintsFr: ['Après l’insertion, comparez les hauteurs des sous-arbres.', 'Distinguez les quatre cas gauche-gauche, droite-droite, gauche-droite et droite-gauche.', 'Une rotation double combine deux rotations simples.']
  },
  {
    id: 'dfa-recognition', title: 'DFA Word Recognition', titleFr: 'Reconnaissance par un AFD',
    description: 'The transition table has one row per state and one column per symbol a, b, ... Return whether the DFA accepts the word.',
    descriptionFr: 'La table de transition a une ligne par état et une colonne par symbole a, b, ... Déterminez si l’AFD accepte le mot.',
    difficulty: 'medium', category: 'Automata', categoryFr: 'Automates',
    starterCode: `let dfa_accept start accepting transitions word = failwith "À implémenter"`,
    solution: `let dfa_accept start accepting transitions word =
  let state=ref start in
  String.iter (fun c -> let a=Char.code c-Char.code 'a' in if !state>=0 then state := if a<0 || a>=Array.length transitions.(!state) then -1 else transitions.(!state).(a)) word;
  !state>=0 && List.mem !state accepting
(* Temps O(|mot|), espace O(1). *)`,
    tests: `let t=[|[|1;0|];[|1;0|]|] in let () = assert (dfa_accept 0 [1] t "a"); assert (dfa_accept 0 [1] t "ba"); assert (not (dfa_accept 0 [1] t "bb")); assert (not (dfa_accept 0 [1] t "")); print_endline "All tests passed!"`,
    hints: ['Partez de l’état initial.', 'Pour chaque lettre, suivez l’unique transition.', 'À la fin, testez si l’état courant est final.'],
    hintsFr: ['Partez de l’état initial.', 'Pour chaque lettre, suivez l’unique transition.', 'À la fin, testez si l’état courant est final.']
  },
  {
    id: 'nfa-recognition', title: 'NFA Word Recognition', titleFr: 'Reconnaissance par un AFND',
    description: 'Each NFA transition maps a state and symbol to a list of states. Track all reachable states after reading the word.',
    descriptionFr: 'Dans un AFND, un état et un symbole mènent à une liste d’états. Suivez tous les états atteignables après lecture du mot.',
    difficulty: 'medium', category: 'Automata', categoryFr: 'Automates',
    starterCode: `let nfa_accept start accepting transitions word = failwith "À implémenter"`,
    solution: `let nfa_accept start accepting transitions word =
  let states=ref [start] in
  String.iter (fun c -> let a=Char.code c-Char.code 'a' in
    let next=List.concat_map (fun q -> if a<0 || a>=Array.length transitions.(q) then [] else transitions.(q).(a)) !states in
    states:=List.sort_uniq compare next) word;
  List.exists (fun q -> List.mem q accepting) !states
(* Temps O(|mot| × transitions parcourues), espace O(nombre d’états). *)`,
    tests: `let t=[|[|[0;1];[]|];[|[];[2]|];[|[];[]|]|] in let () = assert (nfa_accept 0 [2] t "ab"); assert (not (nfa_accept 0 [2] t "a")); assert (nfa_accept 0 [0] t ""); print_endline "All tests passed!"`,
    hints: ['Maintenez l’ensemble des états possibles, pas un état unique.', 'Pour chaque lettre, réunissez les destinations de tous les états courants.', 'Le mot est accepté si un des états obtenus est final.'],
    hintsFr: ['Maintenez l’ensemble des états possibles, pas un état unique.', 'Pour chaque lettre, réunissez les destinations de tous les états courants.', 'Le mot est accepté si un des états obtenus est final.']
  },
  {
    id: 'nfa-determinize', title: 'Subset Transition Core', titleFr: 'Transition sur un sous-ensemble',
    description: 'Implement the transition and accepting-state check for a DFA state represented by a set of NFA states (no epsilon transitions). A complete reachable-state construction is provided in the following exercise.',
    descriptionFr: 'Implémentez la transition et le test d’état final d’un état déterminisé représenté par un ensemble d’états d’AFND, sans transitions epsilon. La construction complète est proposée dans l’exercice suivant.',
    difficulty: 'hard', category: 'Automata', categoryFr: 'Automates',
    starterCode: `let move_subset transitions states symbol = failwith "À implémenter"
let subset_accepting accepting states = failwith "À implémenter"`,
    solution: `let move_subset transitions states symbol = List.concat_map (fun q -> transitions.(q).(symbol)) states |> List.sort_uniq compare
let subset_accepting accepting states = List.exists (fun q -> List.mem q accepting) states
(* Temps lié aux transitions sortantes, plus déduplication. *)`,
    tests: `let t=[|[|[0;1];[]|];[|[];[2]|];[|[];[]|]|] in let () = assert (move_subset t [0] 0=[0;1]); assert (move_subset t [0;1] 1=[2]); assert (move_subset t [] 0=[]); assert (subset_accepting [2] [0;2]); assert (not (subset_accepting [2] [0;1])); print_endline "All tests passed!"`,
    hints: ['Un état déterminisé représente un ensemble d’états de l’AFND.', 'La transition est l’union des transitions des états de l’ensemble.', 'Un ensemble est final s’il contient un état final de l’AFND.'],
    hintsFr: ['Un état déterminisé représente un ensemble d’états de l’AFND.', 'La transition est l’union des transitions des états de l’ensemble.', 'Un ensemble est final s’il contient un état final de l’AFND.']
  },
  {
    id: 'propositional-eval', title: 'Propositional Formula Evaluation', titleFr: 'Évaluation d’une formule propositionnelle',
    description: 'Evaluate a propositional formula under a variable assignment represented by an association list.',
    descriptionFr: 'Évaluez une formule propositionnelle avec une valuation représentée par une liste associative.',
    difficulty: 'medium', category: 'Logic', categoryFr: 'Logique',
    starterCode: `type formula = Var of string | Not of formula | And of formula * formula | Or of formula * formula | Imp of formula * formula\nlet eval valuation formula = failwith "À implémenter"`,
    solution: `type formula = Var of string | Not of formula | And of formula*formula | Or of formula*formula | Imp of formula*formula\nlet rec eval valuation = function\n| Var x -> List.assoc x valuation | Not p -> not (eval valuation p)\n| And(p,q) -> eval valuation p && eval valuation q\n| Or(p,q) -> eval valuation p || eval valuation q\n| Imp(p,q) -> not (eval valuation p) || eval valuation q\n(* Temps O(taille formule × recherche valuation), pile O(profondeur). *)`,
    tests: `let () = assert (eval ["p",true] (Or(Var "p",Var "q"))); assert (not (eval ["p",true;"q",false] (Imp(Var "p",Var "q")))); assert (eval ["p",false] (Imp(Var "p",Var "p"))); assert (not (eval ["p",true] (Not(Var "p")))); print_endline "All tests passed!"`,
    hints: ['Associez chaque constructeur au connecteur logique correspondant.', 'L’implication est fausse uniquement si antécédent vrai et conséquent faux.', 'Utilisez && et || pour profiter de l’évaluation paresseuse.'],
    hintsFr: ['Associez chaque constructeur au connecteur logique correspondant.', 'L’implication est fausse uniquement si antécédent vrai et conséquent faux.', '&& et || évaluent paresseusement.']
  },
  {
    id: 'dpll-sat', title: 'DPLL SAT Solver', titleFr: 'Résolution SAT par DPLL',
    description: 'Basic DPLL for CNF. A literal is (variable, polarity), a clause is a literal list, and a formula is a clause list. Return satisfiability.',
    descriptionFr: 'DPLL pour une FNC. Un littéral est (variable, polarité), une clause est une liste de littéraux et une formule une liste de clauses. Retournez la satisfiabilité.',
    difficulty: 'hard', category: 'Logic', categoryFr: 'Logique',
    starterCode: `type literal = int * bool\ntype cnf = literal list list\nlet dpll formula = failwith "À implémenter"`,
    solution: `type literal = int*bool\ntype cnf = literal list list\nlet dpll formula =\n  let rec solve clauses assignment =\n    let cs=List.filter_map (fun cl -> if List.exists (fun l->List.mem l assignment) cl then None else Some(List.filter (fun (v,p)->not(List.mem (v,not p) assignment)) cl)) clauses in\n    if List.exists ((=)[]) cs then false else if cs=[] then true else\n    match List.find_opt (function [_]->true | _->false) cs with\n    | Some [(v,p)] -> solve cs ((v,p)::assignment)\n    | _ -> let v,p=List.hd(List.hd cs) in solve cs ((v,p)::assignment) || solve cs ((v,not p)::assignment)\n  in solve formula []\n(* Pire cas exponentiel O(2^n × taille(F)); pile O(n). *)`,
    tests: `let () = assert (dpll [[1,true];[1,false;2,true]]); assert (not (dpll [[1,true];[1,false]])); assert (dpll []); assert (not (dpll [[]])); assert (dpll [[1,true;2,true];[1,false;2,true];[1,true;2,false]]); print_endline "All tests passed!"`,
    hints: ['Simplifiez les clauses sous l’affectation partielle.', 'Une clause vide signale un conflit ; une FNC sans clause est satisfaite.', 'Traitez les clauses unitaires puis branchez sur un littéral.'],
    hintsFr: ['Simplifiez les clauses avec l’affectation partielle.', 'Une clause vide signale un conflit ; une FNC vide est satisfaite.', 'Traitez les clauses unitaires puis branchez sur un littéral.']
  },
  {
    id: 'alpha-beta', title: 'Minimax with Alpha-Beta Pruning', titleFr: 'Min-Max avec élagage alpha-bêta',
    description: 'Evaluate a complete game tree with alternating maximizing/minimizing levels and prune branches that cannot change the result.',
    descriptionFr: 'Évaluez un arbre complet de jeu avec niveaux MAX/MIN alternés et élaguez les branches qui ne peuvent modifier le résultat.',
    difficulty: 'hard', category: 'Search', categoryFr: 'Recherche arborescente',
    starterCode: `type game = Score of int | Moves of game list\nlet alpha_beta tree = failwith "À implémenter"`,
    solution: `type game = Score of int | Moves of game list\nlet alpha_beta tree =\n  let rec visit maxing alpha beta = function\n  | Score x -> x | Moves [] -> invalid_arg "empty node"\n  | Moves xs -> let value=ref (if maxing then min_int else max_int) and a=ref alpha and b=ref beta and rest=ref xs in\n    while !rest<>[] && !a < !b do let x=visit (not maxing) !a !b (List.hd !rest) in rest:=List.tl !rest;\n      if maxing then (value:=max !value x; a:=max !a !value) else (value:=min !value x; b:=min !b !value)\n    done; !value\n  in visit true min_int max_int tree\n(* O(b^d) pire cas, O(b^(d/2)) avec ordre idéal ; pile O(d). *)`,
    tests: `let () = assert (alpha_beta (Moves [Moves [Score 3;Score 5];Moves [Score 2;Score 9]])=3); assert (alpha_beta (Score 7)=7); assert (alpha_beta (Moves [Moves [Score (-4);Score 0];Moves [Score 2;Score 1]])=1); print_endline "All tests passed!"`,
    hints: ['MAX choisit le maximum et MIN le minimum.', 'Transmettez alpha et beta, les meilleures garanties respectives.', 'Élaguez quand alpha >= beta.'],
    hintsFr: ['MAX choisit le maximum et MIN le minimum.', 'Transmettez alpha et beta, les meilleures garanties respectives.', 'Élaguez quand alpha >= beta.']
  },
  {
    id: 'game-attractor', title: 'Game Graph Attractor', titleFr: 'Attracteur d’un graphe de jeu',
    description: 'Compute vertices from which Player 0 can force reaching target. owner.(v)=0: some successor suffices; owner.(v)=1: every successor must be in the set.',
    descriptionFr: 'Calculez les sommets depuis lesquels le joueur 0 peut forcer l’atteinte de target. owner.(v)=0 : un successeur suffit ; owner.(v)=1 : tous les successeurs doivent appartenir à l’ensemble.',
    difficulty: 'hard', category: 'Graphs', categoryFr: 'Graphes',
    starterCode: `let attractor successors owner target = failwith "À implémenter"`,
    solution: `let attractor successors owner target =\n  let n=Array.length successors and win=Array.make (Array.length successors) false in\n  List.iter (fun v->win.(v)<-true) target;\n  let changed=ref true in while !changed do changed:=false;\n    for v=0 to n-1 do if not win.(v) then let s=successors.(v) in\n      let yes=if owner.(v)=0 then List.exists (fun u->win.(u)) s else s<>[] && List.for_all (fun u->win.(u)) s in\n      if yes then (win.(v)<-true; changed:=true)\n    done\n  done;\n  Array.to_list (Array.mapi (fun i b->i,b) win) |> List.filter_map (fun(i,b)->if b then Some i else None)\n(* O(V(V+E)) par passes, espace O(V+E). *)`,
    tests: `let () = assert (attractor [|[1];[2];[1;3];[]|] [|0;1;0;1|] [3]=[0;1;2;3]); assert (attractor [|[1];[]|] [|0;1|] [1]=[0;1]); assert (attractor [|[1];[]|] [|1;1|] [1]=[1]); assert (attractor [||] [||] []=[]); print_endline "All tests passed!"`,
    hints: ['Initialisez l’ensemble avec les sommets cibles.', 'Ajoutez un sommet de 0 avec au moins un successeur gagnant.', 'Ajoutez un sommet de 1 seulement si tous ses successeurs sont gagnants, puis itérez jusqu’au point fixe.'],
    hintsFr: ['Initialisez avec les sommets cibles.', 'Ajoutez un sommet de 0 avec un successeur gagnant.', 'Ajoutez un sommet de 1 si tous ses successeurs sont gagnants, puis répétez jusqu’au point fixe.']
  },
  {
    id: 'lzw', title: 'LZW Compression', titleFr: 'Compression LZW',
    description: 'Encode a byte string with LZW. Initially each one-byte string maps to its byte value (0..255); return emitted codes.',
    descriptionFr: 'Encodez une chaîne d’octets avec LZW. Chaque chaîne d’un octet est initialement associée à sa valeur (0..255) ; retournez les codes émis.',
    difficulty: 'hard', category: 'Compression', categoryFr: 'Compression',
    starterCode: `let lzw_encode text = failwith "À implémenter"`,
    solution: `let lzw_encode text =\n  let d=Hashtbl.create 512 in for i=0 to 255 do Hashtbl.add d (String.make 1 (Char.chr i)) i done;\n  let next=ref 256 and w=ref "" and out=ref [] in\n  String.iter (fun c -> let wc= !w ^ String.make 1 c in\n    if Hashtbl.mem d wc then w:=wc else (out:=Hashtbl.find d !w :: !out; Hashtbl.add d wc !next; incr next; w:=String.make 1 c)) text;\n  if !w<>"" then out:=Hashtbl.find d !w :: !out; List.rev !out\n(* O(n) attendu avec hachage, hors coût des concaténations ; espace O(n). *)`,
    tests: `let () = assert (lzw_encode ""=[]); assert (lzw_encode "A"=[65]); assert (lzw_encode "ABABABA"=[65;66;256;258]); print_endline "All tests passed!"`,
    hints: ['Gardez le plus long préfixe courant déjà dans le dictionnaire.', 'Quand son extension par l’octet suivant est absente, émettez le code et ajoutez cette extension.', 'Émettez le dernier préfixe après la boucle.'],
    hintsFr: ['Gardez le plus long préfixe courant du dictionnaire.', 'Quand son extension manque, émettez son code et ajoutez cette extension.', 'Émettez le dernier préfixe après la boucle.']
  },
  {
    id: 'regex-thompson', title: 'Thompson Construction', titleFr: 'Construction de Thompson',
    description: 'Convert a regular-expression AST (empty language, epsilon, character, union, concatenation, Kleene star) into an epsilon-NFA.',
    descriptionFr: 'Convertissez un AST d’expression régulière (langage vide, epsilon, caractère, union, concaténation, étoile) en AFND à transitions epsilon.',
    difficulty: 'hard', category: 'Automata', categoryFr: 'Automates',
    starterCode: `type regex = Zero | Eps | Char of char | Alt of regex * regex | Seq of regex * regex | Star of regex\ntype enfa = { start:int; final:int; transitions:(int * char option * int) list; states:int }\nlet thompson expression = failwith "À implémenter"`,
    solution: `type regex = Zero | Eps | Char of char | Alt of regex*regex | Seq of regex*regex | Star of regex\ntype enfa = { start:int; final:int; transitions:(int*char option*int) list; states:int }\nlet thompson expression =\n  let next=ref 0 and edges=ref [] in\n  let fresh ()=let x= !next in incr next; x in\n  let edge a c b=edges:=(a,c,b)::!edges in\n  let rec build = function\n  | Zero -> fresh (), fresh ()\n  | Eps -> let s=fresh() and f=fresh() in edge s None f; s,f\n  | Char c -> let s=fresh() and f=fresh() in edge s (Some c) f; s,f\n  | Alt(a,b) -> let s=fresh() and f=fresh() in let x,y=build a and u,v=build b in edge s None x; edge s None u; edge y None f; edge v None f; s,f\n  | Seq(a,b) -> let s,y=build a and u,f=build b in edge y None u; s,f\n  | Star r -> let s=fresh() and f=fresh() in let x,y=build r in edge s None f; edge s None x; edge y None x; edge y None f; s,f\n  in let s,f=build expression in {start=s; final=f; transitions=List.rev !edges; states= !next}\n(* Temps et espace O(taille de l’AST), au plus 2 états par nœud. *)`,
    tests: `let accepts a word = let closure qs = let rec go seen = function []->seen | q::rest when List.mem q seen -> go seen rest | q::rest -> let more=List.filter_map (fun(u,c,v)->if u=q && c=None then Some v else None) a.transitions in go (q::seen) (more@rest) in go [] qs in let states=ref (closure [a.start]) in String.iter (fun ch -> let dest=List.concat_map (fun q->List.filter_map (fun(u,c,v)->if u=q && c=Some ch then Some v else None) a.transitions) !states in states:=closure dest) word; List.mem a.final !states\nlet () = assert (accepts (thompson (Seq(Char 'a', Star(Char 'b')))) "abbb"); assert (accepts (thompson Eps) ""); assert (not (accepts (thompson (Char 'a')) "b")); print_endline "All tests passed!"`,
    hints: ['Chaque fragment possède une entrée et une sortie.', 'La concaténation relie les fragments avec une transition epsilon.', 'Union et étoile nécessitent des états frais et des transitions epsilon.'],
    hintsFr: ['Chaque fragment possède une entrée et une sortie.', 'La concaténation relie les fragments avec une transition epsilon.', 'Union et étoile nécessitent des états frais et des transitions epsilon.']
  },
  {
    id: 'bellman-ford', title: 'Bellman-Ford', titleFr: 'Bellman-Ford',
    description: 'Edges are (source, destination, weight). Return distances from source, max_int for unreachable vertices; raise Failure if a reachable negative cycle exists.',
    descriptionFr: 'Les arcs sont (départ, arrivée, poids). Retournez les distances depuis source, max_int pour les sommets inaccessibles ; levez Failure en présence d’un cycle négatif accessible.',
    difficulty: 'hard', category: 'Graphs', categoryFr: 'Graphes',
    starterCode: `let bellman_ford n edges source = failwith "À implémenter"`,
    solution: `let bellman_ford n edges source =\n  let d=Array.make n max_int in d.(source)<-0;\n  for _=1 to n-1 do List.iter (fun (u,v,w)->if d.(u)<>max_int && d.(u)+w<d.(v) then d.(v)<-d.(u)+w) edges done;\n  if List.exists (fun (u,v,w)->d.(u)<>max_int && d.(u)+w<d.(v)) edges then failwith "negative cycle"; d\n(* O(VE) temps, O(V) espace. *)`,
    tests: `let () = assert (bellman_ford 4 [0,1,1;0,2,4;1,2,-2;2,3,3] 0=[|0;1;(-1);2|]); assert ((bellman_ford 3 [0,1,2] 0).(2)=max_int); let raised=try ignore(bellman_ford 3 [0,1,1;1,2,-2;2,1,-2] 0); false with Failure _->true in assert raised; print_endline "All tests passed!"`,
    hints: ['Initialisez source à zéro, les autres distances à l’infini.', 'Relâchez tous les arcs V-1 fois.', 'Un relâchement encore possible révèle un cycle négatif accessible.'],
    hintsFr: ['Initialisez source à zéro, les autres distances à l’infini.', 'Relâchez tous les arcs V-1 fois.', 'Un relâchement encore possible révèle un cycle négatif accessible.']
  },
  {
    id: 'prim', title: 'Prim Minimum Spanning Tree', titleFr: 'Arbre couvrant minimum de Prim',
    description: 'For a connected undirected weighted graph in adjacency arrays, return the MST total weight. Use an O(V²) array implementation.',
    descriptionFr: 'Dans un graphe non orienté pondéré connexe en listes d’adjacence, retournez le poids de l’arbre couvrant minimum. Utilisez une implémentation en O(V²) avec tableaux.',
    difficulty: 'hard', category: 'Graphs', categoryFr: 'Graphes',
    starterCode: `let prim graph = failwith "À implémenter"`,
    solution: `let prim graph =\n  let n=Array.length graph in if n=0 then 0 else\n  let key=Array.make n max_int and used=Array.make n false in key.(0)<-0; let total=ref 0 in\n  for _=1 to n do let u=ref (-1) in for v=0 to n-1 do if not used.(v) && (!u=(-1) || key.(v)<key.(!u)) then u:=v done;\n    if !u=(-1) || key.(!u)=max_int then invalid_arg "disconnected graph"; used.(!u)<-true; total:=!total+key.(!u);\n    List.iter (fun(v,w)->if not used.(v) && w<key.(v) then key.(v)<-w) graph.(!u)\n  done; !total\n(* O(V²+E) temps, O(V) espace. *)`,
    tests: `let () = assert (prim [|[1,1;2,4];[0,1;2,2];[0,4;1,2]|]=3); assert (prim [||]=0); assert (prim [|[1,7];[0,7]|]=7); let raised=try ignore(prim [|[];[]|]); false with Invalid_argument _->true in assert raised; print_endline "All tests passed!"`,
    hints: ['Maintenez pour chaque sommet le poids minimal d’une arête vers l’arbre courant.', 'Ajoutez le sommet non choisi de plus petite clé.', 'Mettez à jour ses voisins et détectez un graphe déconnecté.'],
    hintsFr: ['Maintenez pour chaque sommet le poids minimal d’une arête vers l’arbre courant.', 'Ajoutez le sommet non choisi de plus petite clé.', 'Mettez à jour ses voisins et détectez un graphe déconnecté.']
  },
  {
    id: 'knapsack-01', title: '0/1 Knapsack', titleFr: 'Sac à dos 0/1',
    description: 'Compute the maximum value under a capacity constraint; each item can be selected at most once.',
    descriptionFr: 'Calculez la valeur maximale sans dépasser la capacité ; chaque objet peut être choisi au plus une fois.',
    difficulty: 'medium', category: 'Dynamic Programming', categoryFr: 'Programmation dynamique',
    starterCode: `let knapsack weights values capacity = failwith "À implémenter"`,
    solution: `let knapsack weights values capacity =\n  let dp=Array.make (capacity+1) 0 in\n  for i=0 to Array.length weights-1 do for c=capacity downto weights.(i) do dp.(c)<-max dp.(c) (dp.(c-weights.(i))+values.(i)) done done; dp.(capacity)\n(* O(nC) temps, O(C) espace. Parcours descendant pour usage 0/1. *)`,
    tests: `let () = assert (knapsack [|2;3;4|] [|4;5;7|] 5=9); assert (knapsack [||] [||] 10=0); assert (knapsack [|5|] [|100|] 4=0); assert (knapsack [|1;1;1|] [|2;3;4|] 2=7); print_endline "All tests passed!"`,
    hints: ['Interprétez dp.(c) comme la meilleure valeur pour une capacité c.', 'Pour chaque objet, comparez le choix de le laisser et de le prendre.', 'Parcourez les capacités à rebours pour ne pas reprendre un objet.'],
    hintsFr: ['Interprétez dp.(c) comme la meilleure valeur pour une capacité c.', 'Comparez le choix de laisser ou prendre chaque objet.', 'Parcourez les capacités à rebours pour ne pas reprendre un objet.']
  },
  {
    id: 'levenshtein', title: 'Levenshtein Distance', titleFr: 'Distance de Levenshtein',
    description: 'Compute the minimum number of insertions, deletions, and substitutions needed to transform one string into another.',
    descriptionFr: 'Calculez le nombre minimal d’insertions, suppressions et substitutions pour transformer une chaîne en une autre.',
    difficulty: 'medium', category: 'Dynamic Programming', categoryFr: 'Programmation dynamique',
    starterCode: `let levenshtein a b = failwith "À implémenter"`,
    solution: `let levenshtein a b =\n  let n=String.length a and m=String.length b in\n  let d=Array.init (n+1) (fun i->Array.init (m+1) (fun j->if i=0 then j else if j=0 then i else 0)) in\n  for i=1 to n do for j=1 to m do let c=if a.[i-1]=b.[j-1] then 0 else 1 in d.(i).(j)<-min (d.(i-1).(j)+1) (min (d.(i).(j-1)+1) (d.(i-1).(j-1)+c)) done done; d.(n).(m)\n(* O(|a||b|) temps et espace ; deux lignes réduisent l’espace à O(min(|a|,|b|)). *)`,
    tests: `let () = assert (levenshtein "kitten" "sitting"=3); assert (levenshtein "" "abc"=3); assert (levenshtein "abc" ""=3); assert (levenshtein "same" "same"=0); assert (levenshtein "a" "b"=1); print_endline "All tests passed!"`,
    hints: ['Initialisez la distance aux préfixes vides avec les longueurs correspondantes.', 'Pour chaque paire de préfixes, considérez insertion, suppression et substitution.', 'La substitution coûte zéro si les derniers caractères coïncident.'],
    hintsFr: ['Initialisez les préfixes vides avec leurs longueurs.', 'Considérez insertion, suppression et substitution pour chaque paire de préfixes.', 'La substitution coûte zéro si les caractères finaux sont égaux.']
  },
  {
    id: 'trie', title: 'Trie Prefix Tree', titleFr: 'Arbre préfixe (Trie)',
    description: 'Build a trie for lowercase words and implement membership lookup. A terminal flag distinguishes a stored word from a prefix only.',
    descriptionFr: 'Construisez un trie pour des mots minuscules et implémentez la recherche. Un booléen terminal distingue un mot stocké d’un simple préfixe.',
    difficulty: 'medium', category: 'Data Structures', categoryFr: 'Structures de données',
    starterCode: `type trie = { mutable terminal:bool; children:(char,trie) Hashtbl.t }\nlet empty () = failwith "À implémenter"\nlet insert root word = failwith "À implémenter"\nlet contains root word = failwith "À implémenter"`,
    solution: `type trie = { mutable terminal:bool; children:(char,trie) Hashtbl.t }\nlet empty () = {terminal=false; children=Hashtbl.create 8}\nlet insert root word = let node=ref root in String.iter (fun c -> if not(Hashtbl.mem (!node).children c) then Hashtbl.add (!node).children c (empty()); node:=Hashtbl.find (!node).children c) word; (!node).terminal<-true\nlet contains root word = let node=ref (Some root) in String.iter (fun c -> node:=match !node with None->None | Some n->Hashtbl.find_opt n.children c) word; match !node with Some n->n.terminal | None->false\n(* Recherche/insertion O(longueur du mot) attendu ; espace O(nombre de préfixes distincts). *)`,
    tests: `let () = let t=empty() in insert t "chat"; insert t "chien"; insert t ""; assert (contains t "chat"); assert (contains t "chien"); assert (contains t ""); assert (not(contains t "cha")); assert (not(contains t "chats")); assert (not(contains t "chou")); print_endline "All tests passed!"`,
    hints: ['À chaque caractère, consultez la table de hachage des enfants.', 'Créez le nœud enfant manquant pendant l’insertion.', 'À la fin du mot, marquez le nœud terminal ; un préfixe ne suffit pas pour contains.'],
    hintsFr: ['À chaque caractère, consultez la table de hachage des enfants.', 'Créez le nœud enfant manquant pendant l’insertion.', 'À la fin du mot, marquez le nœud terminal ; un préfixe ne suffit pas pour contains.']
  },
  {
    id: 'id3', title: 'ID3 Information Gain', titleFr: 'Gain d’information ID3',
    description: 'As a first ID3 step, compute the attribute index with greatest information gain for a categorical dataset with boolean labels in the last column. A complete tree construction is provided in the following exercise.',
    descriptionFr: 'Première étape d’ID3 : calculez l’indice de l’attribut de plus grand gain d’information pour des données catégorielles à étiquettes booléennes. La construction complète de l’arbre est proposée dans l’exercice suivant.',
    difficulty: 'hard', category: 'Artificial Intelligence', categoryFr: 'Intelligence artificielle',
    starterCode: `let id3_best_attribute rows = failwith "À implémenter"`,
    solution: `let entropy positives total = if positives=0 || positives=total then 0. else let p=float positives /. float total in -.p *. log p /. log 2. -. (1.-.p) *. log (1.-.p) /. log 2.\nlet id3_best_attribute rows =\n  if rows=[] then invalid_arg "empty dataset";\n  let width=List.length (List.hd rows)-1 in\n  let label r=List.nth r width in\n  let base=entropy (List.length(List.filter label rows)) (List.length rows) in\n  let gain i = let groups=Hashtbl.create 8 in List.iter (fun row->let k=List.nth row i in let old=try Hashtbl.find groups k with Not_found->[] in Hashtbl.replace groups k (label row::old)) rows;\n    base -. Hashtbl.fold (fun _ ys sum -> sum +. float(List.length ys) /. float(List.length rows) *. entropy (List.length(List.filter Fun.id ys)) (List.length ys)) groups 0. in\n  let best=ref 0 in for i=1 to width-1 do if gain i > gain !best then best:=i done; !best\n(* Temps O(mn) attendu avec hachage, espace O(n) ; m attributs, n exemples. *)`,
    tests: `let () = assert (id3_best_attribute [[false;false];[false;false];[true;true];[true;true]]=0); assert (id3_best_attribute [[false;false;false];[true;false;true];[false;true;true];[true;true;true]]=1); let raised=try ignore(id3_best_attribute []); false with Invalid_argument _->true in assert raised; print_endline "All tests passed!"`,
    hints: ['Calculez l’entropie de la classe avant séparation.', 'Pour chaque attribut, regroupez les exemples par valeur et calculez l’entropie pondérée.', 'Le gain est l’entropie initiale moins l’entropie après séparation.'],
    hintsFr: ['Calculez l’entropie de la classe avant séparation.', 'Regroupez les exemples par valeur et calculez l’entropie pondérée.', 'Le gain est l’entropie initiale moins l’entropie après séparation.']
  },
  {
    id: 'subset-dfa-build', title: 'Full NFA Determinization', titleFr: 'Déterminisation complète d’un AFND',
    description: 'Build all reachable DFA states using subset construction. NFA transitions are indexed by state and alphabet symbol; epsilon transitions are not used.',
    descriptionFr: 'Construisez tous les états accessibles de l’AFD par la méthode des sous-ensembles. Les transitions de l’AFND sont indexées par état et symbole ; aucune transition epsilon.',
    difficulty: 'hard', category: 'Automata', categoryFr: 'Automates',
    starterCode: `let determinize transitions start accepting alphabet_size = failwith "À implémenter"`,
    solution: `let determinize transitions start accepting alphabet_size =\n  let initial=[start] and ids=Hashtbl.create 16 and states=ref [] and rows=ref [] and queue=Queue.create () and next=ref 0 in\n  let add set = try Hashtbl.find ids set with Not_found -> let id= !next in incr next; Hashtbl.add ids set id; states:=set::!states; Queue.add set queue; id in\n  ignore(add initial);\n  while not(Queue.is_empty queue) do\n    let set=Queue.take queue in\n    let row=Array.init alphabet_size (fun a -> let dest=List.concat_map (fun q->transitions.(q).(a)) set |> List.sort_uniq compare in add dest) in\n    rows:=row::!rows\n  done;\n  let subsets=Array.of_list(List.rev !states) in\n  let delta=Array.of_list(List.rev !rows) in\n  let finals=Array.map (fun set->List.exists (fun q->List.mem q accepting) set) subsets in\n  (subsets,delta,finals)\n(* O(2^n × alphabet × transition work) au pire ; espace O(2^n × alphabet). *)`,
    tests: `let () = let t=[|[|[0;1];[]|];[|[];[1]|]|] in let sets,d,f=determinize t 0 [1] 2 in assert (Array.length sets=4); assert (sets.(0)=[0]); assert (f.(1)); assert (d.(0).(0)=1); assert (d.(1).(1)=3); assert (d.(3).(0)=2); print_endline "All tests passed!"`,
    hints: ['Un état déterminisé est un ensemble trié d’états de l’AFND.', 'Partez de {start} et ajoutez les ensembles atteints par chaque symbole.', 'Utilisez une file et une table de hachage pour ne traiter chaque ensemble qu’une fois.'],
    hintsFr: ['Un état déterminisé est un ensemble trié d’états de l’AFND.', 'Partez de {start} et ajoutez les ensembles atteints par chaque symbole.', 'Une file et une table de hachage permettent de traiter chaque ensemble une fois.']
  },
  {
    id: 'id3-tree-build', title: 'ID3 Decision Tree Construction', titleFr: 'Construction d’un arbre de décision ID3',
    description: 'Build an ID3 classifier for categorical string-array features and boolean labels. Nodes store the original feature index, branches, and a majority fallback for unseen values.',
    descriptionFr: 'Construisez un classifieur ID3 pour des caractéristiques catégorielles (tableaux de chaînes) et des étiquettes booléennes. Les nœuds stockent l’indice d’origine, les branches et la classe majoritaire par défaut.',
    difficulty: 'hard', category: 'Artificial Intelligence', categoryFr: 'Intelligence artificielle',
    starterCode: `type id3_tree = Leaf of bool | Node of int * (string * id3_tree) list * bool\nlet id3_build examples feature_count = failwith "À implémenter"\nlet id3_predict tree features = failwith "À implémenter"`,
    solution: `type id3_tree = Leaf of bool | Node of int * (string * id3_tree) list * bool\ntype example = string array * bool\nlet entropy p n = if p=0 || p=n then 0. else let x=float p /. float n in -.x*.log x/.log 2. -. (1.-.x)*.log(1.-.x)/.log 2.\nlet id3_build examples feature_count =\n  let rec build rows attrs =\n    let n=List.length rows in\n    if n=0 then Leaf false else\n    let positives=List.fold_left (fun k (_,y)->if y then k+1 else k) 0 rows in\n    let majority=positives*2>n in\n    if positives=0 || positives=n then Leaf majority else if attrs=[] then Leaf majority else\n    let base=entropy positives n in\n    let gain i = let groups=Hashtbl.create 8 in List.iter(fun(x,y)->let v=x.(i) in let old=try Hashtbl.find groups v with Not_found->[] in Hashtbl.replace groups v ((x,y)::old)) rows;\n      base -. Hashtbl.fold(fun _ rs s->let p=List.fold_left(fun k (_,y)->if y then k+1 else k) 0 rs in s+.float(List.length rs)/.float n*.entropy p (List.length rs)) groups 0. in\n    let best=List.fold_left(fun b i->if gain i>gain b then i else b)(List.hd attrs)(List.tl attrs) in\n    let groups=Hashtbl.create 8 in List.iter(fun(x,y)->let v=x.(best) in let old=try Hashtbl.find groups v with Not_found->[] in Hashtbl.replace groups v ((x,y)::old)) rows;\n    let rest=List.filter ((<>) best) attrs in\n    Node(best,Hashtbl.fold(fun v rs acc->(v,build rs rest)::acc) groups [],majority)\n  in build examples (List.init feature_count (fun i->i) )\nlet rec id3_predict tree features = match tree with Leaf b->b | Node(i,branches,default)->try id3_predict (List.assoc features.(i) branches) features with Not_found->default\n(* Complexité O(m n log n) attendue par niveau, profondeur au plus m ; espace O(nm). *)`,
    tests: `let () = let rows=[([|"sunny";"hot"|],false);([|"rain";"cold"|],true);([|"sunny";"cold"|],false)] in let t=id3_build rows 2 in assert (not(id3_predict t [|"sunny";"hot"|])); assert (id3_predict t [|"rain";"cold"|]); assert (not(id3_predict t [|"unknown";"hot"|])); assert (id3_predict (id3_build [] 0) [||]=false); print_endline "All tests passed!"`,
    hints: ['Arrêtez si les exemples sont tous de la même classe ou si aucun attribut ne reste.', 'Choisissez l’attribut de plus grand gain d’information.', 'Construisez récursivement une branche par valeur observée et gardez la majorité pour les valeurs inconnues.'],
    hintsFr: ['Arrêtez si tous les exemples ont la même classe ou s’il ne reste aucun attribut.', 'Choisissez l’attribut de gain d’information maximal.', 'Construisez une branche par valeur et gardez la majorité pour les valeurs inconnues.']
  },
];

export const categories = [...new Set(exercises.map(e => e.category))];

export const getExerciseById = (id: string): Exercise | undefined =>
  exercises.find(e => e.id === id);

export const getExercisesByCategory = (category: string): Exercise[] =>
  exercises.filter(e => e.category === category);

export const getExercisesByDifficulty = (difficulty: Exercise['difficulty']): Exercise[] =>
  exercises.filter(e => e.difficulty === difficulty);
