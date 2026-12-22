"""The sealed-bid auction adapter interface.

The auction tier of the Assuraties flow (specification 07, §6),
seated behind Compose (specification 06, §4): an auction is
created with terms, bids are submitted sealed (encrypted — the
adapter never sees a plaintext bid amount outside the MPC
boundary), the winner is determined inside the encrypted
computation, and the auction is closed out.

Settlement is NOT part of this interface: Compose settles USDC
on Solana through its own settlement path, keeping auction
execution and settlement as distinct stages.

Discipline carried by this interface:

- ``AuctionTerms`` requires an ``authorization_ref`` — no
  auction exists without the governance reference that allowed
  it to be opened.
- Auction-path withdrawals reconcile as ``SOLVER_WITHDREW``
  under Compose's R4 TTL and commit-time reconciliation
  discipline: a bidder pulling out is a failed negotiation,
  never reported as vanished inventory.
- The adapter reports outcomes; Compose owns the divergence
  classification and the settlement that follows a closeout.

This module is the interface and a refusing scaffold
implementation. The encrypted-computation plug-in that makes
it live is the December 15, 2026 build (UZE Auction /
UZE Reverse-Auction scopes, 2026-12-01).
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Protocol


class SealedBidNotPluggedIn(RuntimeError):
    """Raised by the scaffold adapter: the encrypted-computation
    plug-in is not connected yet. The build replaces the
    implementation, not this interface."""


@dataclass(frozen=True)
class AuctionTerms:
    """Terms for creating a sealed-bid auction.

    ``asset_ref`` is a plain string reference to the compose-side
    asset/intent (R4: reference, never a foreign key).
    ``authorization_ref`` carries the governance reference that
    allowed the auction to be opened at all.
    """

    asset_ref: str
    reserve_price_usdc: float | None
    bid_window_seconds: int
    authorization_ref: str
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class AuctionHandle:
    auction_ref: str  # the auction's id — a string reference
    adapter_status: str  # e.g. "SCAFFOLD_UNPLUGGED" until the plug-in lands


@dataclass(frozen=True)
class SealedBid:
    bidder_ref: str  # bidder identity reference (string, R4)
    encrypted_amount: str  # ciphertext — never a plaintext amount


@dataclass(frozen=True)
class SealedBidReceipt:
    auction_ref: str
    bid_ref: str
    accepted: bool


@dataclass(frozen=True)
class WinnerResult:
    auction_ref: str
    winner_ref: str | None  # None until determined
    determined: bool  # False while the encrypted computation has not run


@dataclass(frozen=True)
class AuctionCloseout:
    auction_ref: str
    closed: bool
    settlement_ref: str | None  # compose settlement reference, if any


class ISealedBidAuctionAdapter(Protocol):
    """The only surface Compose calls for sealed-bid auctions."""

    def create_auction(self, terms: AuctionTerms) -> AuctionHandle:
        ...

    def submit_sealed_bid(
        self, handle: AuctionHandle, bid: SealedBid
    ) -> SealedBidReceipt:
        ...

    def determine_winner(self, handle: AuctionHandle) -> WinnerResult:
        ...

    def close_auction(self, handle: AuctionHandle) -> AuctionCloseout:
        ...


class ScaffoldSealedBidAuctionAdapter:
    """Scaffold implementation: every method refuses, by name."""

    def create_auction(self, terms: AuctionTerms) -> AuctionHandle:
        raise SealedBidNotPluggedIn(
            "sealed-bid adapter is scaffold only; the plug-in is not connected"
        )

    def submit_sealed_bid(
        self, handle: AuctionHandle, bid: SealedBid
    ) -> SealedBidReceipt:
        raise SealedBidNotPluggedIn(
            "sealed-bid adapter is scaffold only; the plug-in is not connected"
        )

    def determine_winner(self, handle: AuctionHandle) -> WinnerResult:
        raise SealedBidNotPluggedIn(
            "sealed-bid adapter is scaffold only; the plug-in is not connected"
        )

    def close_auction(self, handle: AuctionHandle) -> AuctionCloseout:
        raise SealedBidNotPluggedIn(
            "sealed-bid adapter is scaffold only; the plug-in is not connected"
        )
