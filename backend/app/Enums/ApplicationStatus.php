<?php

// Valeurs persistées des statuts de candidature. L’énumération borne les états possibles et fournit la
// représentation commune à Eloquent et aux contrôleurs.

namespace App\Enums;

enum ApplicationStatus: string
{
    case New = 'new';
    case Reviewing = 'reviewing';
    case PendingDocuments = 'pending_documents';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
}
