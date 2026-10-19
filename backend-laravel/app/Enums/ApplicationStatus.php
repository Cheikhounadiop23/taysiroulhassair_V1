<?php

namespace App\Enums;

enum ApplicationStatus: string
{
    case New = 'new';
    case Reviewing = 'reviewing';
    case PendingDocuments = 'pending_documents';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
}
