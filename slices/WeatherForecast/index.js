/**
 * @typedef {import("@prismicio/client").Content.WeatherForecastSlice} WeatherForecastSlice
 * @typedef {import("@prismicio/react").SliceComponentProps<WeatherForecastSlice>} WeatherForecastProps
 * @type {import("react").FC<WeatherForecastProps>}
 */
const WeatherForecast = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      Placeholder component for weather_forecast (variation: {slice.variation})
      slices.
      <br />
      <strong>You can edit this slice directly in your code editor.</strong>
      {/**
       * 💡 Use the Prismic MCP server with your code editor
       * 📚 Docs: https://prismic.io/docs/ai#code-with-prismics-mcp-server
       */}
    </section>
  );
};

export default WeatherForecast;
