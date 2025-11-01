import styled from "styled-components";

const Wrapper = styled.section`
  padding: 0 var(--spacing-16);
  display: flex;
  flex-direction: column;
  row-gap: var(--spacing-32);

  div.testimonial-content {
    display: flex;
    flex-direction: column;
    row-gap: var(--spacing-32);
  }

  p.testimonial-text {
    font-size: var(--font-24);
    line-height: 110%;
    letter-spacing: -1px;
    font-weight: 600;
    color: var(--neutral-900);
  }

  p.author-info {
    font-size: var(--font-20);
    font-weight: 400;
    line-height: 140%;
    letter-spacing: -0.5px;
    color: var(--neutral-700);
    font-family: Inter;
  }

  /* ======================================== */
  /* ============= MEDIA QUERY TABLET =============== */
  /* ======================================== */

  @media (min-width: 768px) {
    padding: 0 var(--spacing-32);

    p.testimonial-text {
      font-size: var(--font-34);
      line-height: 130%;
    }
  }

  /* ======================================== */
  /* ============= MEDIA QUERY DESKTOP =============== */
  /* ======================================== */

  @media (min-width: 1440px) {
    padding: 0;
    max-width: 97rem;
    align-self: center;
    align-items: center;

    div.testimonial-content {
      text-align: center;
    }
  }
`;

export default Wrapper;
