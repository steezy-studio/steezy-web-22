import { GetStaticProps } from "next";
import { useContext, useEffect } from "react";
import getClient from "../apollo/client";
import Head from "../components/Head/Head";
import Link from "../components/Link/Link";
import { NavbarContext } from "../components/Navbar/NavbarControls";
import { Large } from "../components/Typo/Large";
import { Micro } from "../components/Typo/Micro";
import { Small } from "../components/Typo/Small";
import { GET_ALL_AREAS } from "../graphql/GetAllAreas";
import {
  PrivacySection,
  StyledPrivacyPolicy,
} from "../pagestyles/StyledPrivacyPolicy";

const LAST_UPDATED = "15 December 2026";
const EMAIL = "hello@steezy.studio";

const PrivacyPolicy = () => {
  const { setNavbarHeader } = useContext(NavbarContext);
  useEffect(() => {
    setNavbarHeader("Privacy Policy");
  }, []);

  const mail = (
    <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
  );

  return (
    <>
      <Head
        pageName={"Privacy Policy"}
        ogTitle={"Privacy Policy"}
        ogDescription={
          "How STEEZY, s.r.o. processes personal data and uses cookies on steezy.studio."
        }
      />
      <StyledPrivacyPolicy>
        <PrivacySection>
          <Large as={"h1"}>Privacy Policy</Large>
          <Micro className='uppercase'>Last updated: {LAST_UPDATED}</Micro>
          <Small>
            This policy explains how we process personal data when you visit
            steezy.studio or get in touch with us, in line with the EU General
            Data Protection Regulation (GDPR).
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            1. Who we are
          </Micro>
          <Small>
            The controller of your personal data is STEEZY, s.r.o., Obilní trh
            4, 602 00 Brno, Czech Republic, Company ID (IČ) 07812558, registered
            in the Commercial Register kept by the Regional Court in Brno,
            Section C, File 110131. You can reach us at {mail}.
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            2. What data we process and why
          </Micro>
          <ul>
            <Small as={"li"}>
              <strong>When you contact us</strong> by email or phone: your
              name, contact details and the content of your message. We use
              them to reply and, if we work together, to prepare and deliver
              the project. Legal basis: steps prior to entering into a contract
              and our legitimate interest in answering enquiries.
            </Small>
            <Small as={"li"}>
              <strong>When you apply for a job or collaboration</strong>: your
              portfolio, CV and contact details. We use them only to assess
              your application. Legal basis: steps prior to entering into a
              contract.
            </Small>
            <Small as={"li"}>
              <strong>When you browse the website</strong>: technical data such
              as IP address, browser type, device and the pages you visit. We
              use them to run the website securely, measure its performance and
              understand how it is used. Legal basis: our legitimate interest
              and, for analytics cookies, your consent.
            </Small>
            <Small as={"li"}>
              <strong>When you order from our apparel shop</strong>: your name,
              delivery and billing details and order history. We use them to
              process and deliver your order. Legal basis: performance of a
              contract and our legal obligations (e.g. accounting).
            </Small>
          </ul>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            3. Cookies
          </Micro>
          <Small>
            Cookies are small files stored in your browser. We use:
          </Small>
          <ul>
            <Small as={"li"}>
              <strong>Necessary cookies</strong> that keep the website working,
              for example remembering that you have closed the cookie notice or
              keeping items in your shopping cart.
            </Small>
            <Small as={"li"}>
              <strong>Analytics cookies</strong> placed through Google Tag
              Manager, which help us understand how visitors use the website.
            </Small>
            <Small as={"li"}>
              <strong>Third-party cookies</strong> from embedded content, such
              as Vimeo videos in our project pages.
            </Small>
          </ul>
          <Small>
            You can delete or block cookies at any time in your browser
            settings. Blocking necessary cookies may affect how the website
            works.
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            4. Who we share data with
          </Micro>
          <Small>
            We do not sell your data. We share it only with service providers
            that help us run the website and our business, and only to the
            extent necessary:
          </Small>
          <ul>
            <Small as={"li"}>Vercel Inc. – website hosting and performance measurement</Small>
            <Small as={"li"}>Google Ireland Ltd. – email, Google Tag Manager and analytics</Small>
            <Small as={"li"}>Vimeo.com, Inc. – video hosting</Small>
            <Small as={"li"}>Shopify International Ltd. – apparel shop and orders</Small>
            <Small as={"li"}>Our accountants, lawyers and public authorities where required by law</Small>
          </ul>
          <Small>
            Some of these providers process data outside the European Economic
            Area, mainly in the USA. Such transfers are protected by the EU–US
            Data Privacy Framework or by the European Commission&apos;s
            standard contractual clauses.
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            5. How long we keep data
          </Micro>
          <Small>
            We keep personal data only as long as needed for the purpose it was
            collected for: enquiries for up to 3 years after our last
            communication, job applications for up to 1 year unless you agree
            otherwise, and contract and accounting documents for the period
            required by Czech law (usually 10 years). Analytics data is kept
            according to the settings of the respective tool.
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            6. Your rights
          </Micro>
          <Small>
            You have the right to access your personal data, have it corrected
            or erased, restrict or object to its processing, receive it in a
            portable format and withdraw your consent at any time. To exercise
            any of these rights, write to us at {mail}.
          </Small>
          <Small>
            You also have the right to lodge a complaint with the Czech Office
            for Personal Data Protection (Úřad pro ochranu osobních údajů,
            www.uoou.gov.cz).
          </Small>
        </PrivacySection>

        <PrivacySection>
          <Micro as={"h2"} className='uppercase'>
            7. Changes
          </Micro>
          <Small>
            We may update this policy from time to time. The current version is
            always available on this page.
          </Small>
        </PrivacySection>
      </StyledPrivacyPolicy>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const client = getClient();
  try {
    const data = await client.query({ query: GET_ALL_AREAS });
    return {
      props: { areas: data.data.Areas },
      revalidate: false,
    };
  } catch (e) {
    return {
      props: { areas: null },
      revalidate: false,
    };
  }
};

export default PrivacyPolicy;
