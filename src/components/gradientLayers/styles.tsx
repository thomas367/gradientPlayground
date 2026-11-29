import styled from 'styled-components';
import { ChevronDown } from 'lucide-react';

export const ButtonsWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`;

export const AddButton = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 27px;
    padding: 0 10px;
    border: 1px solid #465273;
    border-radius: 7px;
    background: #202b47;
    color: #f4f5ff;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;

    @media (hover: hover) {
        &:hover {
            background: #2d3a5b;
            border-color: #9566ff;
        }
    }

    &:focus-visible {
        outline: 2px solid #9566ff;
        outline-offset: 2px;
    }
`;

export const NoLayers = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 16px;
    border: 1px dashed var(--color-border);
    border-radius: 10px;
    gap: 8px;
    text-align: center;
`;

export const LayerList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const NoLayerTitle = styled.p`
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text);
    line-height: 20px;
`;

export const NoLayerDescription = styled.p`
    margin: 0;
    font-size: 12px;
    color: var(--color-text-secondary);
    line-height: 18px;
`;

export const LayerItem = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: var(--color-surface-elevated);
`;

export const LayerHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    min-width: 0;
`;

export const LayerTypeSelectWrapper = styled.div`
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 150px;
    max-width: 100%;
`;

export const LayerTypeSelect = styled.select`
    appearance: none;
    width: 100%;
    height: 28px;
    padding: 0 28px 0 10px;
    border: 1px solid var(--color-secondary-border);
    border-radius: 7px;
    background: #202b47;
    color: var(--color-text);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;

    @media (hover: hover) {
        &:hover {
            background: #2d3a5b;
        }
    }

    &:focus {
        outline: none;
        border-color: var(--color-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }
`;

export const LayerTypeChevron = styled(ChevronDown)`
    position: absolute;
    right: 8px;
    color: var(--color-text-secondary);
    pointer-events: none;
`;

export const LayerActions = styled.div`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`;

export const IconButton = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid var(--color-secondary-border);
    border-radius: 7px;
    background: #202b47;
    color: var(--color-text);

    cursor: pointer;

    &:hover:not(:disabled) {
        background: #2d3a5b;
        border-color: var(--color-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }

    &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
    }
`;

export const EyeButton = styled(IconButton)<{ $enabled: boolean }>`
    background: ${(props): string => (props.$enabled ? '#202b47' : '#111827')};
    color: ${(props): string => (props.$enabled ? 'var(--color-text)' : '#76829c')};
`;

export const LayerInfo = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
`;

export const ResetContainer = styled.div`
    display: flex;
    align-items: center;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
`;

export const ResetButton = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px;
    border: 1px solid var(--color-secondary-border);
    border-radius: 5px;
    background: #202b47;
    color: var(--color-text);
    font-family: inherit;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition:
        background 150ms,
        border-color 150ms;

    &:hover {
        background: #2a3654;
        border-color: var(--color-primary-hover);
    }

    &:active {
        background: #192136;
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }
`;
