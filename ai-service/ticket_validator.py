import hmac
import hashlib
import os

SECRET = os.environ["TICKET_SECRET"].encode()

def sign_ticket(ticket_id: str) -> str:
    """Call this when a ticket is issued; embed `ticket_id:signature` in its QR code."""
    return hmac.new(SECRET, ticket_id.encode(), hashlib.sha256).hexdigest()

def is_valid_ticket(ticket_id: str, provided_signature: str) -> bool:
    return hmac.compare_digest(sign_ticket(ticket_id), provided_signature)
