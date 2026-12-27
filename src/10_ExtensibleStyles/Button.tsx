import styled from 'styled-components';
import type { CSSObject } from 'styled-components';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonStyles = CSSObject;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  styles?: ButtonStyles;
  children: ReactNode;
}

const StyledButton = styled.button<ButtonProps>(
  ({ styles }) => ({
    // デフォルトスタイル
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#007bff',
    color: '#fff',
    fontSize: '14px',
    fotWeight: 600,
    cursor: 'pointer',

    // 利用側から渡されたスタイルで拡張
    ...styles,
  })
);

function Button({ styles, children, ...props }: ButtonProps) {
  return (
    <StyledButton styles={styles} {...props}>
      {children}
    </StyledButton>
  );
}

export default Button;