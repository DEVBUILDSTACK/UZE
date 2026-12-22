"""Sealed-bid auction adapter — the Assuraties auction tier's
interface, seated behind Compose. See interface.py."""

from .interface import (
    AuctionCloseout,
    AuctionHandle,
    AuctionTerms,
    ISealedBidAuctionAdapter,
    ScaffoldSealedBidAuctionAdapter,
    SealedBid,
    SealedBidNotPluggedIn,
    SealedBidReceipt,
    WinnerResult,
)

__all__ = [
    "AuctionCloseout",
    "AuctionHandle",
    "AuctionTerms",
    "ISealedBidAuctionAdapter",
    "ScaffoldSealedBidAuctionAdapter",
    "SealedBid",
    "SealedBidNotPluggedIn",
    "SealedBidReceipt",
    "WinnerResult",
]
