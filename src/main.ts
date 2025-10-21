import { createRxForwardReq, createRxNostr, noopVerifier } from "rx-nostr";

const rxn = createRxNostr({
  authenticator: "auto",
  verifier: noopVerifier,
});
rxn.addDefaultRelays(["wss://cagliostr.compile-error.net"]);

const rxq = createRxForwardReq();

rxn.use(rxq).subscribe(({ event }) => {
  console.log(event.content);
});

rxq.emit([{ kinds: [1] }]);
