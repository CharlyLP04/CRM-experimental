import { type I18n } from '@lingui/core';
import { Container } from 'react-email';
import { Link } from 'src/components/Link';
import { ShadowText } from 'src/components/ShadowText';

type FooterProps = {
  i18n: I18n;
};

export const Footer = ({ i18n }: FooterProps) => (
  <Container style={{ marginTop: '12px' }}>
    <ShadowText>
      <>
        Grid.mx
        <br />
        Código que impulsa tu empresa.
      </>
    </ShadowText>
    <ShadowText>
      <Link href="https://grid.mx/" value={i18n._('Website')} />
    </ShadowText>
  </Container>
);