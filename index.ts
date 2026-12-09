export type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | null
  | boolean
  | undefined;
export type ClassDictionary = Record<string, any>;
export type ClassArray = Array<ClassValue>;

// use recursion
export default function classNames(...args: Array<ClassValue>): string
  const classes = []

  args.forEach((arg) => {
    if (!arg) return

    if (typeof arg === 'string' || typeof arg === 'number') {
      classes.push(String(arg))
    } else if (Array.isArray(arg)) {
      const inner = classNames(...arg)
      if (inner) classes.push(inner)
    } else if (typeof arg === 'object') {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.push(key)
      }
    }
  })

  return classes.join(' ')
}

// use array.flat

export default function classNames(...args: Array<ClassValue>): string {
  const flattenArgs = args.flat(Infinity).filter((arg) => Boolean(arg));
  const len = flattenArgs.length;
  const res = [];

  for (let i = 0; i < len; i++) {
    if (typeof flattenArgs[i] === "string") {
      res.push(flattenArgs[i]);
    } else if (typeof flattenArgs[i] === "number") {
      res.push(flattenArgs[i].toString());
    } else if (typeof flattenArgs[i] === "object") {
      for (const [key, value] of Object.entries(flattenArgs[i])) {
        if (Boolean(value)) {
          res.push(key);
        }
      }
    }
  }

  return res.join(" ");
}
