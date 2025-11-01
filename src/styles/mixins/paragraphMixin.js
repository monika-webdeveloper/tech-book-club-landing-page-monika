import { css } from "styled-components";

export const paragraphMixin = (size = "2rem", weight = 400, spacing) => css`
  font-size: ${size};
  font-weight: ${weight};
  color: var(--neutral-700);
  letter-spacing: ${spacing};
  line-height: 140%;
  font-family: "Inter", sans-serif;
`;
