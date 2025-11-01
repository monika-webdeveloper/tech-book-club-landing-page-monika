import styled from "styled-components";
import { Button } from "./Button";

export const BlackButton = styled(Button)`
  background-color: var(--neutral-900);
  color: var(--neutral-0);
  outline: 2px solid var(--neutral-0);
  &:hover {
    background: linear-gradient(
      to right,
      var(--neutral-700),
      var(--neutral-900)
    );
    &:focus {
      outline: 2px solid var(--neutral-0);
      outline-offset: 4px;
      box-shadow: 0 0 0 1px var(--neutral-0);
    }
  }

  @media (min-width: 768px) {
    font-size: ${(props) => props.size || "3.8rem"};
    width: 38rem;
  }
`;
