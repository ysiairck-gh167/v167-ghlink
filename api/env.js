module.exports = (req, res) => {
  res.status(200).json({
    personal: process.env.V168_PERSONAL_CANARY || null,
    fork: process.env.V167_FORK_CANARY || null,
    nodeopts: process.env.NODE_OPTIONS || null,
    pwned: process.env.PWNED_BY_NODE_OPTIONS || null,
    at: process.env.V201_AT_CANARY || null,
    owner: process.env.VERCEL_ENV || null
  });
};
