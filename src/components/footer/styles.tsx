import styled from 'styled-components';

export const Footer = styled.footer`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    margin-top: 32px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
    color: var(--color-text-secondary);
    font-size: 12px;
    line-height: 18px;
`;

export const AuthorLink = styled.a`
    color: var(--color-primary);
    font-weight: 500;
    text-decoration: none;
    transition: color 150ms;

    &:hover {
        color: var(--color-primary-hover);
        text-decoration: underline;
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 3px;
        border-radius: 2px;
    }
`;
