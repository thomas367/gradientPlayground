import type React from 'react';
import { Header } from 'components/header/header';
import { Layout } from 'components/layout/layout';
import { LeftSection } from 'components/section/leftSection';
import { RightSection } from 'components/section/rightSection';
import { ToastContainer } from 'react-toastify';

import * as Styled from './styles';

export function App(): React.JSX.Element {
    return (
        <Layout>
            <Header />
            <Styled.Workspace>
                <LeftSection />
                <RightSection />
            </Styled.Workspace>
            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                theme="dark"
                hideProgressBar
                newestOnTop
                limit={3}
            />
        </Layout>
    );
}
