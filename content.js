window.addEventListener( 'load', _run );

console.log( "[ext] 'Abril' is running." );

function _run() {
    remove();
}

function remove() {

    if ( location.hostname?.startsWith( 'assine.' ) ) {
        return;
    }

    document.querySelector( '#ip_abril' )?.remove();

    const footer = document.querySelector( 'footer' );
    if ( footer ) {
        footer.previousElementSibling?.remove();
        footer.nextElementSibling?.remove();
        footer.remove();
    }

    const article = document.querySelector( 'article' );
    removeNextSiblings( article?.parentElement );

    document.querySelector( 'section.noreadme-audima' )?.remove();

    const ads = document.querySelectorAll( 'div.ads' );
    for ( const ad of ads ) {
        ad.remove();
    }

    document.querySelector( 'div.top-share' )?.remove();
    document.querySelector( '#relacionadas_marfeel_single' )?.remove();

    const other = document.querySelector( '#mais_lidas_marfeel_single' );
    if ( other ) {
        removeNextSiblings( other );
        other.remove();
    }
}

function removeNextSiblings( el ) {
    while ( el?.nextElementSibling ) {
        el.nextElementSibling.remove();
    }
}
