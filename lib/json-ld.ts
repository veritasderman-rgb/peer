/* Text pro <script type="application/ld+json">. „<“ se zapisuje jako \u003c, takže „</script>“ ani „<!--“
   v datech skript neukončí; pro JSON je to tentýž znak. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
