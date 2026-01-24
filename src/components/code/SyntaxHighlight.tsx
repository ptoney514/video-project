// SyntaxHighlight component - HTML/CSS token coloring
import { colors } from '../../lib/design-tokens';

export type TokenType =
  | 'tag'
  | 'attribute'
  | 'string'
  | 'keyword'
  | 'property'
  | 'value'
  | 'comment'
  | 'punctuation'
  | 'text'
  | 'number'
  | 'selector'
  | 'function';

interface Token {
  text: string;
  type: TokenType;
}

interface SyntaxHighlightProps {
  tokens: Token[];
  visibleChars?: number;
}

// Color mapping for token types
const tokenColors: Record<TokenType, string> = {
  tag: colors.codeTag,
  attribute: colors.codeAttribute,
  string: colors.codeString,
  keyword: colors.codeKeyword,
  property: colors.codeAttribute,
  value: colors.codeString,
  comment: colors.codeComment,
  punctuation: colors.gray[500],
  text: colors.codeForeground,
  number: colors.codeNumber,
  selector: colors.codeTag,
  function: colors.codeKeyword,
};

export const SyntaxHighlight: React.FC<SyntaxHighlightProps> = ({
  tokens,
  visibleChars = Infinity,
}) => {
  let charCount = 0;

  return (
    <span>
      {tokens.map((token, index) => {
        const tokenStart = charCount;
        charCount += token.text.length;

        // Calculate visible portion of this token
        if (tokenStart >= visibleChars) {
          return null; // Token not yet visible
        }

        const visibleText =
          charCount <= visibleChars
            ? token.text
            : token.text.slice(0, visibleChars - tokenStart);

        return (
          <span
            key={index}
            style={{
              color: tokenColors[token.type],
            }}
          >
            {visibleText}
          </span>
        );
      })}
    </span>
  );
};

// Helper function to create tokens from HTML string
export function parseHTMLTokens(html: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < html.length) {
    // Comment
    if (html.slice(i, i + 4) === '<!--') {
      const endIndex = html.indexOf('-->', i);
      const end = endIndex === -1 ? html.length : endIndex + 3;
      tokens.push({ text: html.slice(i, end), type: 'comment' });
      i = end;
      continue;
    }

    // Opening tag
    if (html[i] === '<' && html[i + 1] !== '/') {
      tokens.push({ text: '<', type: 'punctuation' });
      i++;

      // Tag name
      let tagName = '';
      while (i < html.length && /[a-zA-Z0-9]/.test(html[i])) {
        tagName += html[i];
        i++;
      }
      if (tagName) {
        tokens.push({ text: tagName, type: 'tag' });
      }

      // Attributes
      while (i < html.length && html[i] !== '>') {
        // Whitespace
        if (/\s/.test(html[i])) {
          let ws = '';
          while (i < html.length && /\s/.test(html[i])) {
            ws += html[i];
            i++;
          }
          tokens.push({ text: ws, type: 'text' });
          continue;
        }

        // Self-closing
        if (html[i] === '/') {
          tokens.push({ text: '/', type: 'punctuation' });
          i++;
          continue;
        }

        // Attribute name
        let attrName = '';
        while (i < html.length && /[a-zA-Z0-9-]/.test(html[i])) {
          attrName += html[i];
          i++;
        }
        if (attrName) {
          tokens.push({ text: attrName, type: 'attribute' });
        }

        // Equals sign
        if (html[i] === '=') {
          tokens.push({ text: '=', type: 'punctuation' });
          i++;
        }

        // Attribute value
        if (html[i] === '"' || html[i] === "'") {
          const quote = html[i];
          let value = quote;
          i++;
          while (i < html.length && html[i] !== quote) {
            value += html[i];
            i++;
          }
          if (html[i] === quote) {
            value += quote;
            i++;
          }
          tokens.push({ text: value, type: 'string' });
        }
      }

      if (html[i] === '>') {
        tokens.push({ text: '>', type: 'punctuation' });
        i++;
      }
      continue;
    }

    // Closing tag
    if (html.slice(i, i + 2) === '</') {
      tokens.push({ text: '</', type: 'punctuation' });
      i += 2;

      let tagName = '';
      while (i < html.length && /[a-zA-Z0-9]/.test(html[i])) {
        tagName += html[i];
        i++;
      }
      if (tagName) {
        tokens.push({ text: tagName, type: 'tag' });
      }

      if (html[i] === '>') {
        tokens.push({ text: '>', type: 'punctuation' });
        i++;
      }
      continue;
    }

    // Text content
    let text = '';
    while (i < html.length && html[i] !== '<') {
      text += html[i];
      i++;
    }
    if (text) {
      tokens.push({ text, type: 'text' });
    }
  }

  return tokens;
}

// Helper function to create tokens from CSS string
export function parseCSSTokens(css: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < css.length) {
    // Comment
    if (css.slice(i, i + 2) === '/*') {
      const endIndex = css.indexOf('*/', i);
      const end = endIndex === -1 ? css.length : endIndex + 2;
      tokens.push({ text: css.slice(i, end), type: 'comment' });
      i = end;
      continue;
    }

    // Whitespace
    if (/\s/.test(css[i])) {
      let ws = '';
      while (i < css.length && /\s/.test(css[i])) {
        ws += css[i];
        i++;
      }
      tokens.push({ text: ws, type: 'text' });
      continue;
    }

    // Braces
    if (css[i] === '{' || css[i] === '}') {
      tokens.push({ text: css[i], type: 'punctuation' });
      i++;
      continue;
    }

    // Colon and semicolon
    if (css[i] === ':' || css[i] === ';') {
      tokens.push({ text: css[i], type: 'punctuation' });
      i++;
      continue;
    }

    // Property or selector (simplified)
    let word = '';
    while (i < css.length && /[a-zA-Z0-9\-_#.[\]=~^$*|]/.test(css[i])) {
      word += css[i];
      i++;
    }
    if (word) {
      // Determine if selector or property based on context
      const isSelector = word.startsWith('.') || word.startsWith('#') || /^[a-z]+$/.test(word);
      tokens.push({ text: word, type: isSelector ? 'selector' : 'property' });
      continue;
    }

    // String values
    if (css[i] === '"' || css[i] === "'") {
      const quote = css[i];
      let str = quote;
      i++;
      while (i < css.length && css[i] !== quote) {
        str += css[i];
        i++;
      }
      if (css[i] === quote) {
        str += quote;
        i++;
      }
      tokens.push({ text: str, type: 'string' });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(css[i])) {
      let num = '';
      while (i < css.length && /[0-9.%a-zA-Z]/.test(css[i])) {
        num += css[i];
        i++;
      }
      tokens.push({ text: num, type: 'number' });
      continue;
    }

    // Other characters
    tokens.push({ text: css[i], type: 'text' });
    i++;
  }

  return tokens;
}

// Convenience function for creating manual token arrays
export function t(text: string, type: TokenType): Token {
  return { text, type };
}
