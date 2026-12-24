/**
 * The 960 wide copy of a project's cover, for phones and list rows. Every picture directly in
 * public/images/projects/ has one in small/, under the same name (tests/covers.test.ts).
 */
export const smallCover = (src: string) => src.replace(/^\/images\/projects\/([^/]+)$/, "/images/projects/small/$1")
