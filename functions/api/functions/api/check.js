
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const username = (url.searchParams.get("username") || "")
    .replace(/^@/, "").trim();

  if (!/^[A-Za-z0-9_]{1,15}$/.test(username)) {
    return json({
      username,
      status: "INVALID",
      details: "Invalid username format."
    });
  }

  try {
    const response = await fetch(
      "https://x.com/" + encodeURIComponent(username),
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; PublicProfileChecker/1.0)",
          "Accept": "text/html,application/xhtml+xml"
        },
        redirect: "follow"
      }
    );

    const html = await response.text();
    const lower = html.toLowerCase();

    if (/account suspended|this account has been suspended|account is suspended/.test(lower)) {
      return json({
        username,
        status: "SUSPENDED",
        details: "X page explicitly indicates suspension."
      });
    }

    if (/this account doesn't exist|account doesn't exist|page doesn't exist|could not find this account/.test(lower)) {
      return json({
        username,
        status: "INVALID",
        details: "X page indicates the account was not found."
      });
    }

    if (response.ok && (
      lower.includes('name="twitter:description"') ||
      lower.includes('property="og:title"') ||
      lower.includes('twitter:site')
    )) {
      return json({
        username,
        status: "LIVE",
        details: "Public profile metadata returned."
      });
    }

    return json({
      username,
      status: "UNKNOWN",
      details: "Not enough public information to confirm status."
    });

  } catch (error) {
    return json({
      username,
      status: "FAILED",
      details: "Could not reach X from the checker service."
    });
  }
}
