import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initPhoneClickTracking } from "@/lib/phoneClickTracking";

describe("phone click tracking", () => {
  let stop: () => void;
  beforeEach(() => { stop = initPhoneClickTracking(); });
  afterEach(() => {
    stop();
    document.body.innerHTML = "";
    delete (window as any).gtag;
  });

  it("sends phone_click with the link and page path for any tel: link", () => {
    const gtag = vi.fn();
    (window as any).gtag = gtag;
    document.body.innerHTML = '<a href="tel:+14257571199"><svg id="icon"></svg></a><a id="other" href="/schedule">Quote</a>';
    document.getElementById("icon")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "phone_click", { link_url: "tel:+14257571199", page_path: window.location.pathname });
    document.getElementById("other")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(gtag).toHaveBeenCalledTimes(1);
  });

  it("does nothing when gtag is not loaded", () => {
    document.body.innerHTML = '<a id="call" href="tel:+14257571199">Call</a>';
    expect(() => document.getElementById("call")!.dispatchEvent(new MouseEvent("click", { bubbles: true }))).not.toThrow();
  });
});
