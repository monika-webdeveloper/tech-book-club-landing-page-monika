import { css } from "styled-components";

export const flexMixin = (justify = "flex-start", align = "center") => css`
  display: flex;
  justify-content: ${justify};
  align-items: ${align};
  gap: 10px;
`;
