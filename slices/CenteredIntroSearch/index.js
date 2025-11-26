/**
 * @typedef {import("@prismicio/client").Content.CenteredIntroSearchSlice} CenteredIntroSearchSlice
 * @typedef {import("@prismicio/react").SliceComponentProps<CenteredIntroSearchSlice>} CenteredIntroSearchProps
 * @type {import("react").FC<CenteredIntroSearchProps>}
 */
// import 
const CenteredIntroSearch = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      Placeholder component for centered_intro_search (variation:{" "}
      {slice.variation}) slices.
      <br />
      <strong>You can edit this slice directly in your code editor.</strong>
      {/**
       * 💡 Use the Prismic MCP server with your code editor
       * 📚 Docs: https://prismic.io/docs/ai#code-with-prismics-mcp-server
       */}
    </section>
  );
};

export default CenteredIntroSearch;









