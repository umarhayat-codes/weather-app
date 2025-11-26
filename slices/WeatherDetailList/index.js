/**
 * @typedef {import("@prismicio/client").Content.WeatherDetailListSlice} WeatherDetailListSlice
 * @typedef {import("@prismicio/react").SliceComponentProps<WeatherDetailListSlice>} WeatherDetailListProps
 * @type {import("react").FC<WeatherDetailListProps>}
 */
const WeatherDetailList = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      Placeholder component for weather_detail_list (variation:{" "}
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

export default WeatherDetailList;
