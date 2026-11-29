import styled from 'styled-components';

export const Wrapper = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: min(100% - 32px, 1440px);
    min-height: 100vh;
    margin: 0 auto;
    padding: 20px 0;
`;

export const Workspace = styled.main`
    display: grid;
    flex: 1;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    align-items: start;

    @media (max-width: 900px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;
