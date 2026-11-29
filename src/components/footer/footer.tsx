import type React from 'react';

import * as Styled from './styles';

export function Footer(): React.JSX.Element {
    return (
        <Styled.Footer>
            Built by{' '}
            <Styled.AuthorLink href="https://thomasliakos.gr" target="_blank">
                Thomas Liakos
            </Styled.AuthorLink>{' '}
            &middot; &copy; 2026
        </Styled.Footer>
    );
}
