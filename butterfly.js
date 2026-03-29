$(function () {
  $("#restore").hide();
  $("#transform").on("click", function () {
    $("#restore").show();
    $("#transform").hide();
    $("#p1").html(
      "The <strong>butterfly</strong> metamorphosis are egg, larva (caterpillar), pupa (chrysalis), and adult <strong>butterfly</strong>:",
    );
    $("title").text("Challenge: The changing butterfly");
    $("h1").text("The Butterfly");
    $("#p1").html(
      "The <strong>butterfly</strong> metamorphosis are egg, larva (caterpillar), pupa (chrysalis), and adult <strong>butterfly</strong>:",
    );
    $("h2").addClass("butterfly");
    $("img").attr("src", "images/butterfly.jpg");
    $("a").attr("href", "https://en.wikipedia.org/wiki/Butterfly");
    $("a").attr("target", "_blank");
    $("a").attr("rel", "noopener noreferrer");
    $("a").text("Butterfly");

    $("#p1").addClass("butterfly");
    $("a").after("<ul>");
    $("ul").append(
      "<li>Butterflies undergo metamorphosis, transforming from caterpillars to winged adults.</li>",
    );
    $("ul").append(
      "<li>They have colorful wings covered with tiny scales that create intricate patterns.</li>",
    );
    $("ul").append(
      "<li>Butterfly populations are indicators of a healthy environment and biodiversity.</li>",
    );
    $("ul").append(
      "<li>Butterflies can see ultraviolet light, which helps them find flowers and mates.</li>",
    );
    $("ul").append(
      "<li>Butterflies use their long proboscis to sip nectar from flowers.</li>",
    );
  });

  $("#restore").on("click", function () {
    location.reload(true);
  });
});
