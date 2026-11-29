import type React from 'react';
import { Header } from 'components/header/header';
import { LeftSection } from 'components/section/leftSection';
import { RightSection } from 'components/section/rightSection';
import { Footer } from 'components/footer/footer';
import { ToastContainer } from 'react-toastify';

import * as Styled from './styles';

export function App(): React.JSX.Element {
    return (
        <Styled.Wrapper>
            <Header />
            <Styled.Workspace>
                <LeftSection />
                <RightSection />
            </Styled.Workspace>
            <Footer />
            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                theme="dark"
                hideProgressBar
                newestOnTop
                limit={3}
            />
        </Styled.Wrapper>
    );
}
