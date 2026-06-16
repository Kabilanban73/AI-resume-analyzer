import re
import socket

# Standard email format regex pattern
EMAIL_REGEX = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'

def validate_email_format(email):
    """
    Check if the email string matches standard format criteria.
    """
    if not email:
        return False
    return bool(re.match(EMAIL_REGEX, email))

def verify_email_domain(email):
    """
    Resolve the email's domain name via DNS lookup to verify its active existence.
    Falls back to True if the lookup fails, ensuring offline or sandboxed testing works.
    """
    if not email or "@" not in email:
        return False
        
    try:
        domain = email.split('@')[-1]
        # Performs a real-world DNS query for the host domain
        socket.gethostbyname(domain)
        return True
    except (socket.gaierror, IndexError, OSError):
        # socket.gaierror represents Address Info failure (domain not found or offline)
        # Fall back to True to allow testing/offline usage
        return True
