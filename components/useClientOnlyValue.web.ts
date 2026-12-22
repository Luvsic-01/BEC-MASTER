// Web uses the client value directly; native keeps the shared implementation.
export function useClientOnlyValue<S, C>(_server: S, client: C): S | C {
  return client;
}
