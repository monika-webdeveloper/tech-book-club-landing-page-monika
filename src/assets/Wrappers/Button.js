import styled from "styled-components";

export const Button = styled.button`
  padding: var(--spacing-20) var(--spacing-24);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Martian Mono;
  column-gap: var(--spacing-16);
  height: 6.4rem;
  font-size: var(--font-16);
  line-height: 130%;
  font-weight: 600;
  letter-spacing: -1.2px;
  color: var(--neutral-900);
  outline: 2px solid var(--neutral-900);
  outline-offset: -2px;
  border-radius: 0.8rem;
  background-color: var(--salmon-50);
  text-transform: uppercase;
  z-index: 2;
  transition: all 1s linear;
  cursor: pointer;
  box-shadow: none;
  &:hover {
    background: linear-gradient(to right, var(--salmon-100), var(--salmon-50));
  }
  &:focus {
    outline: 2px solid black;
    outline-offset: 4px;
    box-shadow: 0 0 0 1px black;
  }
`;
